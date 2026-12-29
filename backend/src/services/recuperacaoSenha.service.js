
import { randomBytes, createHash } from 'node:crypto';
import prisma from '../config/prisma.js';
import { enviarEmail } from './email.service.js';
import { gerarHashSenha } from './senha.service.js';



export async function solicitarRecuperacaoSenha(email) {
    const emailNormalizado = email.toLowerCase().trim();

    const admin = await prisma.admin.findUnique({
        where: {
            email: emailNormalizado
        }
    });

    if (!admin || !admin.ativo) {
        return {
            mensagem: 'Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha.'
        };
    }

    const token = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

    const expiraEm = new Date(Date.now() + 60 * 60 * 1000);


    await prisma.tokenRedefinicaoSenha.updateMany({
        where: {
            admin_id: admin.id,
            usado_em: null
        },
        data: {
            usado_em: new Date()
        }
    });

    const registro = await prisma.tokenRedefinicaoSenha.create({
        data: {
            admin_id: admin.id,
            token_hash: tokenHash,
            expira_em: expiraEm
        }
    });

    const linkRecuperacao =
        `${process.env.FRONTEND_URL}/redefinir-senha/${token}`;

    try {
        await enviarEmail({
            destinatario: admin.email,
            assunto: 'Redefinição de senha - Panificadora Morena',
            html: `
                <h1>Redefinição de senha</h1>
                <p>Recebemos uma solicitação para redefinir sua senha.</p>
                <p>O link é válido por 1 hora.</p>
                <a href="${linkRecuperacao}">Redefinir minha senha</a>
                <p>Se você não solicitou essa alteração, ignore este e-mail.</p>
            `
        });
    } catch (erro) {
        await prisma.tokenRedefinicaoSenha.delete({
            where: {
                id: registro.id
            }
        });

        console.error('Erro ao enviar e-mail de recuperação:', erro);
    }

    return {
        mensagem: 'Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha.'
    };
}



export async function redefinirSenha(token, senha) {
    const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

    const registro = await prisma.tokenRedefinicaoSenha.findUnique({
        where: {
            token_hash: tokenHash
        }
    });

    if (
        !registro ||
        registro.usado_em ||
        registro.expira_em <= new Date()
    ) {
        throw Object.assign(
            new Error('Token inválido, expirado ou já utilizado.'),
            { statusCode: 400 }
        );
    }

    const senhaHash = await gerarHashSenha(senha);

    await prisma.$transaction(async (tx) => {
        const tokenAtualizado = await tx.tokenRedefinicaoSenha.updateMany({
            where: {
                id: registro.id,
                usado_em: null,
                expira_em: {
                    gt: new Date()
                }
            },
            data: {
                usado_em: new Date()
            }
        });

        if (tokenAtualizado.count !== 1) {
            throw Object.assign(
                new Error('Token inválido, expirado ou já utilizado.'),
                { statusCode: 400 }
            );
        }

        await tx.admin.update({
            where: {
                id: registro.admin_id
            },
            data: {
                senha: senhaHash
            }
        });

        await tx.sessaoAdmin.updateMany({
            where: {
                admin_id: registro.admin_id,
                revogado_em: null
            },
            data: {
                revogado_em: new Date()
            }
        });
    });

    return {
        mensagem: 'Senha redefinida com sucesso. Faça login novamente.'
    };
}
