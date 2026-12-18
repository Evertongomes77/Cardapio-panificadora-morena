import { criarCategoria } from "../services/categoria.service.js";


export async function cadastrarCategoria(req,res){
    try{
        const categoria= await criarCategoria(req.body);
        res.status(201).json({
            message: 'categoria cadastrada com sucesso!',categoria
        })
    }
    catch (error) {
    console.error('ERRO AO CADASTRAR:', error);

    return res.status(500).json({
        mensagem: 'Erro ao cadastrar categoria.'
    });
}
}