import prisma from "../config/prisma.js";


export async function criarCategoria(dado){
       return await prisma.categoria.create({
        data:{
            nome: dado.nome,
            descricao: dado.descricao,
            ordem: dado.ordem
        }
    })
}


export async function buscarCategoria(){
    return await prisma.categoria.findMany();   
}