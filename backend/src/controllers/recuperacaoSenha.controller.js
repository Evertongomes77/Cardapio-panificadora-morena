
import {solicitarRecuperacaoSenha,redefinirSenha} from '../services/recuperacaoSenha.service.js';

export async function solicitarRecuperacao(req, res, next) {
    try {
        const { email } = req.body;

        const resultado = await solicitarRecuperacaoSenha(email);

        return res.status(200).json(resultado);
    } catch (erro) {
        next(erro);
    }
}

export async function confirmarRedefinicaoSenha(req, res, next) {
    try {
        const { token, senha } = req.body;

        const resultado = await redefinirSenha(token, senha);

        return res.status(200).json(resultado);
    } catch (erro) {
        next(erro);
    }
}
