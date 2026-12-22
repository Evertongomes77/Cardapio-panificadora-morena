import prisma from "../config/prisma";



export async function cadastrarProdutos(dado){
    return await prisma.produto.create({
        data:{
            nome: dado.nome,
            descricao:dado.descricao,
            preco: dado.preco,
            categoria: dado.categoria,
        }
    })
}