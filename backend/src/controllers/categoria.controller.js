import { criarCategoria } from "../services/categoria.service.js";
import { listarCategoria } from "../services/categoria.service.js";
import { atualizarCategoria } from "../services/categoria.service.js";
import { deletarCategoria } from "../services/categoria.service.js";

export async function cadastrarCategoria(req, res,next) {
    try {
        const categoria = await criarCategoria(req.body);
        res.status(201).json({
            mensagem: 'categoria cadastrada com sucesso!',
        dados: categoria
        });
    }
    catch (error) {
        return next(error)
    }
}

export async function buscarCategoria(req, res,next) {
    try {
        const categorias = await listarCategoria();
        res.status(200).json({
            mesagem: 'Categorias listadas com sucesso.',
            dados: categorias
        })
    }
    catch (error) {
        return next(error)
    }
}

export async function editarCategoria(req, res,next) {
    const { id } = req.params;
    try {
        const categoriaAtualizada = await atualizarCategoria(id, req.body);
        res.status(200).json({ 
            mensagem: 'Categoria atualizada com sucesso.', 
            dados: categoriaAtualizada 
        });
    }
    catch (error) {
        return next(error)
    }
}

export async function excluirCategoria(req, res,next) {
    const { id } = req.params;
    try {
        const categoriaExcluida = await deletarCategoria(id);
        res.status(200).json({ 
            mensagem: 'Categoria excluída com sucesso.', 
            dados: categoriaExcluida });
    }
    catch (error) {
        return next(error)
    }
}