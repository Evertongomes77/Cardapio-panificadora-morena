import { loginAdmin } from '../services/auth.service.js';
import { encerrarSessao } from '../services/auth.service.js';




export async function realizarLogin(req, res, next) {
    try {
        const { email, senha } = req.body;

        const resultado = await loginAdmin(email, senha);

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso.',
            dados: resultado
        });
    } catch (erro) {
        next(erro);
    }
}


export async function realizarLogout(req, res, next) {
    try {
        const token = req.headers.authorization.slice(7);

        await encerrarSessao(token);

        return res.status(200).json({
            mensagem: 'Logout realizado com sucesso.'
        });
    } catch (erro) {
        next(erro);
    }
}


export async function obterAdminAutenticado(req, res) {
    return res.status(200).json({
        mensagem: 'Administrador autenticado.',
        dados: {
            id: req.admin.id,
            email: req.admin.email
        }
    });
}