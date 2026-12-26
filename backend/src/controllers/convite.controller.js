import { criarConvite } from '../services/convite.service.js';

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