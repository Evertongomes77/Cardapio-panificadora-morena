import { Router } from 'express';

import { enviarConvite } from '../controllers/convite.controller.js';
import { validarDados } from '../middlewares/validarDados.js';
import { conviteSchema } from '../schemas/convite.schemas.js';

const router = Router();

router.post(
    '/',
    validarDados(conviteSchema),
    enviarConvite
);

export default router;