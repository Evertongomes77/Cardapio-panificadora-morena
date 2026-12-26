import { randomBytes, createHash } from 'node:crypto';
import prisma from '../config/prisma.js';
import { enviarEmail } from './email.service.js';

export async function criarConvite(email, adminId) {
    const token = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256')
        .update(token)
        .digest('hex');

    const expiraEm = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const convite = await prisma.conviteAdmin.create({
        data: {
            email: email.toLowerCase().trim(),
            token_hash: tokenHash,
            admin_id: adminId,
            expira_em: expiraEm
        }
    });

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