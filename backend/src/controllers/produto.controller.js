import { cadastrarProdutos } from "../services/produtos.service.js";
import { BuscarProdutos } from "../services/produtos.service.js";
import { buscarProdutoId } from "../services/produtos.service.js";
import { atualizarProduto } from "../services/produtos.service.js";
import { apagarProduto } from "../services/produtos.service.js";

export async function criarProduto(req,res,next){
    try{
        const produto= await cadastrarProdutos(req.body);
        return res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso.',
            dados: produto})
    }
    catch(error){
        return next(error)
    }
}

export async function listarProdutos(req,res,next){
    try{
        const produtos= await BuscarProdutos();
        return res.status(200).json({
            mensagem: 'Produtos listados com sucesso.',
            dados: produtos
        });
    }
    catch(error){
      return next(error)
    }
}

export async function listarProdutoId(req,res,next){
    const {id}= req.params
    try{
        const produto= await buscarProdutoId(id);
        return res.status(200).json({
            mensagem: 'Produto encontrado com sucesso.',
            dados: produto
        })
    }
    catch(error){
        return next(error)
    }
}

export async function editarProduto(req,res,next){
    const {id}= req.params;
    try{
        const produto= await atualizarProduto(id, req.body);
        return res.status(200).json({
            message: 'Produto atualizado com sucesso.',
            dados: produto
        })
    }
    catch(error){
        return next(error)
    }
}

export async function deletarProduto(req,res,next){
    const {id}= req.params;
    try{
        const produto= await apagarProduto(id);
        return res.status(200).json({
            mensagem: 'Produto excluído com sucesso.',
            dados: produto
        });
    }
    catch(error){
        return next(error)
    }
}