import { cadastrarProdutos } from "../services/produtos.service.js";
import { BuscarProdutos } from "../services/produtos.service.js";
import { buscarProdutoId } from "../services/produtos.service.js";
import { atualizarProduto } from "../services/produtos.service.js";
import { apagarProduto } from "../services/produtos.service.js";

export async function criarProduto(req,res){
    try{
        const produto= await cadastrarProdutos(req.body);
        return res.status(201).json({
            message: 'Produto cadastrado com sucesso.',produto})
    }
    catch(error){
        console.error('Erro ao cadastrar produtos:',error)
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao cadastrar produtos.'
        })
    }
}

export async function listarProdutos(req,res){
    try{
        const produtos= await BuscarProdutos();
        return res.status(200).json(produtos);
    }
    catch(error){
        console.error(error)
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao buscar produtos'
        });
    }
}

export async function listarProdutoId(req,res){
    const {id}= req.params
    try{
        const produto= await buscarProdutoId(id);
        return res.status(200).json(produto)
    }
    catch(error){
        console.error(error);
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao buscar produto'
        });
    }
}

export async function editarProduto(req,res){
    const {id}= req.params;
    try{
        const produto= await atualizarProduto(id, req.body);
        return res.status(200).json({
            message: 'Produto atualizado com sucesso.',produto
        })
    }
    catch(error){
        console.error(error);
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao atualizar produto!'
        });
    }
}

export async function deletarProduto(req,res){
    const {id}= req.params;
    try{
        const produto= await apagarProduto(id);
        return res.status(200).json({
            message:'Produto apagado com sucesso.', produto
        });
    }
    catch(error){
        console.error(error);
        return res.status(error.statusCode || 500).json({
            message: error.message || 'Erro ao apagar produto.'
        });
    }
}