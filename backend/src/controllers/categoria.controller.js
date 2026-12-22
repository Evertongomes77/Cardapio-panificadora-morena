import { criarCategoria } from "../services/categoria.service.js";
import { listarCategoria } from "../services/categoria.service.js";
import { atualizarCategoria } from "../services/categoria.service.js";
import { deletarCategoria } from "../services/categoria.service.js";

export async function cadastrarCategoria(req, res) {
    try {
        const categoria = await criarCategoria(req.body);
        res.status(201).json({
            message: 'categoria cadastrada com sucesso!', categoria
        })
    }
    catch (error) {
        console.error('ERRO AO CADASTRAR:', error);

        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao cadastrar categoria.'
        });
    }
}

export async function buscarCategoria(req, res) {
    try {
        const categoria = await listarCategoria();
        res.status(200).json(categoria)
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao buscar categoria' });
    }
}

export async function editarCategoria(req, res) {
    const { id } = req.params;
    try {
        const categoriaAtualizada = await atualizarCategoria(id, req.body);
        res.status(200).json({ message: 'Categoria atualizada.', categoriaAtualizada });
    }
    catch (error) {
        console.error('ERRO AO ATUALIZAR:', error);

        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao atualizar categoria!'
        });
    }
}

export async function excluirCategoria(req, res) {
    const { id } = req.params;
    try {
        const categoriaExcluida = await deletarCategoria(id);
        res.status(200).json({ message: 'Categoria deletada com sucesso.', categoriaExcluida });
    }
    catch (error) {
        console.error('ERRO AO DELETAR:', error);

        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao deletar categoria!'
        });
    }
}