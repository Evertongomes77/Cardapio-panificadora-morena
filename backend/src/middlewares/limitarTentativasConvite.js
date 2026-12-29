import { rateLimit } from 'express-rate-limit';

const limitarTentativasConvite = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    message: {
        mensagem: 'Muitas tentativas de aceitar convite. Tente novamente em 15 minutos.'
    },

    standardHeaders: 'draft-8',
    legacyHeaders: false
});

export default limitarTentativasConvite;