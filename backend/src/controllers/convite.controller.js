import {criarConvite,aceitarConvite} from '../services/convite.service.js';

export async function enviarConvite(req, res, next) {
    try {
        const { email } = req.body;

        const resultado = await criarConvite(email, req.admin.id);

        return res.status(201).json({
            mensagem: resultado.mensagem
        });
    } catch (erro) {
        next(erro);
    }
}


export async function confirmarConvite(req, res, next) {
    try {
        const { token, nome, senha } = req.body;

        const resultado = await aceitarConvite(token, nome, senha);

        return res.status(201).json({
            mensagem: resultado.mensagem
        });
    } catch (erro) {
        next(erro);
    }
}