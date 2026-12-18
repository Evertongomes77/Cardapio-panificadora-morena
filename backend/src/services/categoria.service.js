import prisma from "../config/prisma.js";


export async function criarCategoria(dado) {
    const categoriaExistente = await prisma.categoria.findUnique({
        where:{
            nome: dado.nome
        }
    });

    if (categoriaExistente) {
        const error = new Error('Já existe uma categoria com esse nome.');
        error.statusCode = 409;
        throw error;
    }

    return await prisma.categoria.create({
        data: {
            nome: dado.nome,
            descricao: dado.descricao,
            ordem: dado.ordem
        }
    })
}


export async function listarCategoria() {
    const response = await prisma.categoria.findMany({
        orderBy: {
            ordem: 'asc'
        }
    });
    return response;
}

export async function atualizarCategoria(id, dado) {
    const response = await prisma.categoria.update({
        where: {
            id: Number(id)
        },
        data: {
            nome: dado.nome,
            descricao: dado.descricao,
            ordem: dado.ordem
        }
    })
}

export async function deletarCategoria(id) {
    const response = await prisma.categoria.delete({
        where: {
            id: Number(id)
        }
    })
    return response;
}