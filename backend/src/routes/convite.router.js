import { Router } from 'express';

import { enviarConvite } from '../controllers/convite.controller.js';
import { validarDados } from '../middlewares/validarDados.js';
import { conviteSchema } from '../schemas/convite.schema.js';
import { autenticarAdmin } from '../middlewares/autenticarAdmin.js';




const router = Router();

router.post(
    '/',
    autenticarAdmin,
    validarDados(conviteSchema),
    enviarConvite
);

export default router;