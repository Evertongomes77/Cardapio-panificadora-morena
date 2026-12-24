import {
    cadastrarProdutos,
    BuscarProdutos,
    buscarProdutoId,
    atualizarProduto,
    apagarProduto
} from "../services/produtos.service.js";

export async function criarProduto(req, res, next) {
    try {
        if (!req.file) {
            return res.status(400).json({
                mensagem: 'A imagem do produto é obrigatória.'
            });
        }

        const produto = await cadastrarProdutos(req.body, req.file);

        return res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso.',
            dados: produto
        });
    } catch (error) {
        return next(error);
    }
}

export async function listarProdutos(req, res, next) {
    try {
        const produtos = await BuscarProdutos();

        return res.status(200).json({
            mensagem: 'Produtos listados com sucesso.',
            dados: produtos
        });
    } catch (error) {
        return next(error);
    }
}

export async function listarProdutoId(req, res, next) {
    try {
        const produto = await buscarProdutoId(req.params.id);

        return res.status(200).json({
            mensagem: 'Produto encontrado com sucesso.',
            dados: produto
        });
    } catch (error) {
        return next(error);
    }
}

export async function editarProduto(req, res, next) {
    try {
        const produto = await atualizarProduto(
            req.params.id,
            req.body,
            req.file
        );

        return res.status(200).json({
            mensagem: 'Produto atualizado com sucesso.',
            dados: produto
        });
    } catch (error) {
        return next(error);
    }
}

export async function deletarProduto(req, res, next) {
    try {
        const produto = await apagarProduto(req.params.id);

        return res.status(200).json({
            mensagem: 'Produto excluído com sucesso.',
            dados: produto
        });
    } catch (error) {
        return next(error);
    }
}