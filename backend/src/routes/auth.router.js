import { Router } from 'express';

import {
    realizarLogin,
    realizarLogout, obterAdminAutenticado
} from '../controllers/auth.controller.js';

import { autenticarAdmin } from '../middlewares/autenticarAdmin.js';
import { validarDados } from '../middlewares/validarDados.js';
import { loginSchema } from '../schemas/login.schemas.js';
import limitarTentativasLogin from '../middlewares/limitarTentativasLogin.js';

const router = Router();

router.post(
    '/login',
    limitarTentativasLogin,
    validarDados(loginSchema),
    realizarLogin
);
router.post('/logout', autenticarAdmin, realizarLogout);
router.get('/me', autenticarAdmin, obterAdminAutenticado);

export default router;