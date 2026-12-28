import 'dotenv/config';
import prisma from '../src/config/prisma.js';
import { gerarHashSenha } from '../src/services/senha.service.js';

async function criarAdminInicial() {
    const nome = process.env.ADMIN_NOME?.trim();
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const senha = process.env.ADMIN_SENHA;

    if (!nome || !email || !senha) {
        throw new Error('Informe ADMIN_NOME, ADMIN_EMAIL e ADMIN_SENHA.');
    }

    if (senha.length < 12) {
        throw new Error('A senha inicial deve ter pelo menos 12 caracteres.');
    }

    const admin = await prisma.$transaction(
        async (transacao) => {
            const existente = await transacao.admin.findFirst();

            if (existente) {
                throw new Error(
                    'Já existe um administrador. Criação inicial bloqueada.'
                );
            }

            const hashSenha = await gerarHashSenha(senha);

            return await transacao.admin.create({
                data: {
                    nome,
                    email,
                    senha: hashSenha
                }
            });
        },
        {
            isolationLevel: 'Serializable'
        }
    );

    console.log('Administrador inicial criado com sucesso!');
    console.log(`E-mail: ${admin.email}`);
}

try {
    await criarAdminInicial();
} catch (erro) {
    console.error('Erro ao criar administrador:', erro);
    process.exitCode = 1;
} finally {
    await prisma.$disconnect();
}