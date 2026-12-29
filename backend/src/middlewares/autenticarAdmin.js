import prisma from '../config/prisma.js';
import { gerarHashToken } from '../services/auth.service.js';

export async function autenticarAdmin(req, res, next) {
    try {
        const autorizacao = req.headers.authorization;

        if (!autorizacao || !autorizacao.startsWith('Bearer ')) {
            return res.status(401).json({
                mensagem: 'Autenticação necessária.'
            });
        }

        const token = autorizacao.slice(7);
        if (!/^[a-f0-9]{64}$/i.test(token)) {
            return res.status(401).json({
                mensagem: 'Token inválido.'
            });
        }

        const tokenHash = gerarHashToken(token);

        const sessao = await prisma.sessaoAdmin.findUnique({
            where: {
                token_hash: tokenHash
            },
            include: {
                admin: true
            }
        });

        if (
            !sessao ||
            sessao.revogado_em ||
            sessao.expira_em <= new Date() ||
            !sessao.admin.ativo
        ) {
            return res.status(401).json({
                mensagem: 'Sessão inválida ou expirada.'
            });
        }

        req.admin = {
            id: sessao.admin.id,
            email: sessao.admin.email
        };

        next();
    } catch (erro) {
        next(erro);
    }
}