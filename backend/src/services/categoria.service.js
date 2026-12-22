import { number } from "zod";
import prisma from "../config/prisma.js";


export async function criarCategoria(dado) {
    const categoriaExistente = await prisma.categoria.findUnique({
        where: {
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
    const categoriaExistente = await prisma.categoria.findUnique({
        where: {
            id: Number(id)
        }
    });
    if (!categoriaExistente) {
        const error = new Error('Categoria não encontrada!');
        error.statusCode = 404;
        throw error;
    }

    const nomeEmUso = await prisma.categoria.findUnique({
        where: {
            nome: dado.nome,
            NOT: {
                id: Number(id)
            }
        }
    });
    if (nomeEmUso) {
        const error = new Error('Já existe outra categoria com esse nome.');
        error.statusCode = 409;
        throw error;
    }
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
    return response;
}

export async function deletarCategoria(id) {
    const categoria = await prisma.categoria.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            produtos: true
        }
    });

    if (!categoria) {
        const error = new Error('Categoria não encontrada.');
        error.statusCode = 404;
        throw error;
    }
    if(categoria.produtos.length>0){
        const error= new Error('Não é possível excluir categorias com produtos vinculados.');
        error.statusCode= 409;
        throw error;
    }
    const response = await prisma.categoria.delete({
        
        where: {
            id: Number(id)
        }
    })
    return response;
}