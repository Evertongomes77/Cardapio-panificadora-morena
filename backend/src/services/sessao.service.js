import prisma from '../config/prisma.js';

export async function limparSessoes() {
    const resultado = await prisma.sessaoAdmin.deleteMany({
        where: {
            OR: [
                {
                    expira_em: {
                        lt: new Date()
                    }
                },
                {
                    revogado_em: {
                        not: null
                    }
                }
            ]
        }
    });

    return resultado.count;
}