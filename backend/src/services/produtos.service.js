import prisma from "../config/prisma.js";
import cloudinary from "../config/cloudinary.js";
import { enviarImagem } from "./imagem.service.js";


async function excluirImagem(publicId) {
    try {
        const resultado = await cloudinary.uploader.destroy(publicId);

        if (
            resultado.result !== 'ok' &&
            resultado.result !== 'not found'
        ) {
            console.error(
                `Falha ao excluir imagem ${publicId}:`,
                resultado
            );
        }
    } catch (erro) {
        console.error(
            `Não foi possível excluir a imagem ${publicId}:`,
            erro
        );
    }
}


export async function cadastrarProdutos(dado, arquivo) {
    const imagem = await enviarImagem(arquivo.buffer);

    try {
        const produto = await prisma.produto.create({
            data: {
                categoria_id: dado.categoria_id,
                nome: dado.nome,
                descricao: dado.descricao,
                imagem: imagem.url,
                imagem_public_id: imagem.publicId,
                ativo: dado.ativo ?? true,
                preco: dado.preco,
                ordem: dado.ordem ?? 0
            }
        });

        return produto;
        } catch (error) {
        await excluirImagem(imagem.publicId);
        throw error;
    }
}


export async function BuscarProdutos() {
    return await prisma.produto.findMany();
}


export async function buscarProdutoId(id) {
    const produto = await prisma.produto.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!produto) {
        const error = new Error('Produto não encontrado.');
        error.statusCode = 404;
        throw error;
    }

    return produto;
}


export async function atualizarProduto(id, dado, arquivo) {
    const produtoExistente = await buscarProdutoId(id);

    let novaImagem = null;

    if (arquivo) {
        novaImagem = await enviarImagem(arquivo.buffer);
    }

    let produto;

    try {
        produto = await prisma.produto.update({
            where: {
                id: Number(id)
            },
            data: {
                categoria_id: dado.categoria_id,
                nome: dado.nome,
                descricao: dado.descricao,
                ativo: dado.ativo,
                preco: dado.preco,
                ordem: dado.ordem,

                ...(novaImagem && {
                    imagem: novaImagem.url,
                    imagem_public_id: novaImagem.publicId
                })
            }
        });
    } catch (error) {
        if (novaImagem) {
            await excluirImagem(novaImagem.publicId);
        }

        throw error;
    }

    if (novaImagem) {
        await excluirImagem(produtoExistente.imagem_public_id);
    }

    return produto;
}


export async function apagarProduto(id) {
    const produtoExistente = await buscarProdutoId(id);

    const produto = await prisma.produto.delete({
        where: {
            id: Number(id)
        }
    });

    await excluirImagem(produtoExistente.imagem_public_id);

    return produto;
}