import { Router } from 'express';

import { enviarConvite,confirmarConvite } from '../controllers/convite.controller.js';
import { validarDados } from '../middlewares/validarDados.js';
import { conviteSchema } from '../schemas/convite.schema.js';
import { autenticarAdmin } from '../middlewares/autenticarAdmin.js';
import { aceitarConviteSchema } from '../schemas/aceitarConvite.schema.js';
import limitarTentativasConvite from '../middlewares/limitarTentativasConvite.js';




const router = Router();

router.post(
    '/',
    autenticarAdmin,
    validarDados(conviteSchema),
    enviarConvite
);

router.post(
    '/aceitar',limitarTentativasConvite,
    validarDados(aceitarConviteSchema),
    confirmarConvite
);

export default router;