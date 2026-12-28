import { rateLimit } from 'express-rate-limit';

const limitarTentativasLogin = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    message: {
        mensagem: 'Muitas tentativas de login. Tente novamente em 15 minutos.'
    },

    standardHeaders: 'draft-8',
    skipSuccessfulRequests: true,
    legacyHeaders: false
});

export default limitarTentativasLogin;