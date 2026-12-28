import { randomBytes, createHash } from 'node:crypto';
import prisma from '../config/prisma.js';
import { verificarSenha } from './senha.service.js';

export function gerarToken() {
    return randomBytes(32).toString('hex');
}

export function gerarHashToken(token) {
    return createHash('sha256')
        .update(token)
        .digest('hex');
}

export async function criarSessao(adminId) {
    const token = gerarToken();
    const tokenHash = gerarHashToken(token);

    const expiraEm = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.sessaoAdmin.create({
        data: {
            admin_id: adminId,
            token_hash: tokenHash,
            expira_em: expiraEm
        }
    });

    return {
        token,
        expiraEm
    };
}

export async function encerrarSessao(token) {
    const tokenHash = gerarHashToken(token);

    await prisma.sessaoAdmin.updateMany({
        where: {
            token_hash: tokenHash,
            revogado_em: null
        },
        data: {
            revogado_em: new Date()
        }
    });
}

export async function loginAdmin(email, senha) {
    const admin = await prisma.admin.findUnique({
        where: {
            email: email.toLowerCase().trim()
        }
    });

    if (!admin || !admin.ativo) {
        throw Object.assign(
            new Error('E-mail ou senha incorretos.'),
            { statusCode: 401 }
        );
    }

    const senhaValida = await verificarSenha(admin.senha, senha);

    if (!senhaValida) {
        throw Object.assign(
            new Error('E-mail ou senha incorretos.'),
            { statusCode: 401 }
        );
    }

    const sessao = await criarSessao(admin.id);

    return {
        admin: {
            id: admin.id,
            nome: admin.nome,
            email: admin.email
        },
        ...sessao
    };
}