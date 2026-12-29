import { rateLimit } from 'express-rate-limit';

const limitarTentativasRecuperacao = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 3,
    message: {
        mensagem: 'Muitas solicitações de recuperação. Tente novamente em 15 minutos.'
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

export default limitarTentativasRecuperacao;