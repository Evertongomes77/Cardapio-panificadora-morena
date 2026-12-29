import { randomBytes, createHash } from 'node:crypto';
import prisma from '../config/prisma.js';
import { enviarEmail } from './email.service.js';
import { gerarHashSenha } from './senha.service.js';



export async function criarConvite(email, adminId) {
    const emailNormalizado = email.toLowerCase().trim();
    const agora = new Date();

    // Remove convites expirados e ainda não utilizados desse e-mail.
    await prisma.conviteAdmin.deleteMany({
        where: {
            email: emailNormalizado,
            utilizado_em: null,
            expira_em: {
                lte: agora
            }
        }
    });

    const adminExistente = await prisma.admin.findUnique({
        where: {
            email: emailNormalizado
        }
    });

    if (adminExistente) {
        throw Object.assign(
            new Error('Já existe um administrador cadastrado com esse e-mail.'),
            { statusCode: 409 }
        );
    }

    const convitePendente = await prisma.conviteAdmin.findFirst({
        where: {
            email: emailNormalizado,
            utilizado_em: null,
            expira_em: {
                gt: agora
            }
        }
    });

    if (convitePendente) {
        throw Object.assign(
            new Error('Já existe um convite pendente para esse e-mail.'),
            { statusCode: 409 }
        );
    }

    const token = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

    const expiraEm = new Date(Date.now() + 24 * 60 * 60 * 1000);

    let convite;

    try {
        convite = await prisma.conviteAdmin.create({
            data: {
                email: emailNormalizado,
                token_hash: tokenHash,
                admin_id: adminId,
                expira_em: expiraEm
            }
        });
    } catch (erro) {
        if (erro.code === 'P2002') {
            throw Object.assign(
                new Error('Já existe um convite pendente para esse e-mail.'),
                { statusCode: 409 }
            );
        }

        throw erro;
    }

    const linkConvite = `${process.env.FRONTEND_URL}/convite/${token}`;

    try {
        await enviarEmail({
            destinatario: convite.email,
            assunto: 'Convite para acessar a Panificadora Morena',
            html: `
                <h1>Você foi convidado!</h1>
                <p>Você recebeu um convite para acessar o painel administrativo da Panificadora Morena.</p>
                <p>O convite é válido por 24 horas.</p>
                <a href="${linkConvite}">Aceitar convite</a>
            `
        });
    } catch (erro) {
        await prisma.conviteAdmin.delete({
            where: { id: convite.id }
        });

        throw erro;
    }

    return {
        mensagem: 'Convite enviado com sucesso.'
    };
}




export async function aceitarConvite(token, nome, senha) {
    const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

    const convite = await prisma.conviteAdmin.findUnique({
        where: {
            token_hash: tokenHash
        }
    });

    if (
        !convite ||
        convite.utilizado_em ||
        convite.expira_em <= new Date()
    ) {
        throw Object.assign(
            new Error('Convite inválido, expirado ou já utilizado.'),
            { statusCode: 400 }
        );
    }

    const emailExistente = await prisma.admin.findUnique({
        where: {
            email: convite.email
        }
    });

    if (emailExistente) {
        throw Object.assign(
            new Error('Já existe um administrador com esse e-mail.'),
            { statusCode: 409 }
        );
    }

    const senhaHash = await gerarHashSenha(senha);

    await prisma.$transaction(async (tx) => {
        const conviteAtualizado = await tx.conviteAdmin.updateMany({
            where: {
                id: convite.id,
                utilizado_em: null,
                expira_em: {
                    gt: new Date()
                }
            },
            data: {
                utilizado_em: new Date()
            }
        });

        if (conviteAtualizado.count !== 1) {
            throw Object.assign(
                new Error('Convite inválido, expirado ou já utilizado.'),
                { statusCode: 400 }
            );
        }

        await tx.admin.create({
            data: {
                nome,
                email: convite.email,
                senha: senhaHash
            }
        });
    });

    return {
        mensagem: 'Convite aceito e administrador cadastrado com sucesso.'
    };
}




export async function limparConvitesExpirados() {
    const resultado = await prisma.conviteAdmin.deleteMany({
        where: {
            expira_em: {
                lt: new Date()
            }
        }
    });

    return resultado.count;
}
