
import prisma from "../config/prisma.js";



export async function cadastrarProdutos(dado) {
    const produto = await prisma.produto.create({
        data: {
            categoria_id: dado.categoria_id,
            nome: dado.nome,
            descricao: dado.descricao,
            imagem: dado.imagem,
            ativo: dado.ativo ?? true,
            preco: dado.preco,
            ordem: dado.ordem ?? 0
        }
    })
    return produto
}



export async function BuscarProdutos() {
    const produtos = await prisma.produto.findMany();
    return produtos
}

export async function buscarProdutoId(id) {
    const produto = await prisma.produto.findUnique({
        where: {
            id: Number(id)
        }
    })
    if (!produto) {
        const error = new Error('Produto não encontrado')
        error.statusCode = 404;
        throw error;
    }
    return produto;
}

export async function atualizarProduto(id, dado) {
    const produtoExistente= await prisma.produto.findUnique({
        where:{
            id: Number(id)
        }
    });
    if(!produtoExistente){
        const error= new Error('Produto não encontrado');
        error.statusCode= 404;
        throw error;
    }

    const produto = await prisma.produto.update({
        where: {
            id: Number(id)
        },
        data: {
            categoria_id: dado.categoria_id,
            nome: dado.nome,
            descricao: dado.descricao,
            imagem: dado.imagem,
            ativo: dado.ativo,
            preco: dado.preco,
            ordem: dado.ordem
        }
    })
    return produto;
}

export async function apagarProduto(id){
    const produtoExistente= await prisma.produto.findUnique({
        where:{
            id: Number(id)
        }
    });
    if(!produtoExistente){
        const error= new Error('Produto não encontrado.');
        error.statusCode= 404;
        throw error;
    }
    const produto= await prisma.produto.delete({
        where:{
            id: Number(id)
        }
    });
    return produto;
}