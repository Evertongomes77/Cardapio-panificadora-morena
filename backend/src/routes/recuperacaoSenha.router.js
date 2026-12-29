import { Router } from 'express';
import {solicitarRecuperacao,confirmarRedefinicaoSenha} from '../controllers/recuperacaoSenha.controller.js';
import { validarDados } from '../middlewares/validarDados.js';
import {solicitarRecuperacaoSchema,redefinirSenhaSchema} from '../schemas/recuperarSenha.schema.js';
import limitarTentativasRecuperacao from '../middlewares/limitarTentativasRecuperacao.js';

const router = Router();

router.post(
    '/solicitar',limitarTentativasRecuperacao,
    validarDados(solicitarRecuperacaoSchema),
    solicitarRecuperacao
);

router.post(
    '/redefinir',limitarTentativasRecuperacao,
    validarDados(redefinirSenhaSchema),
    confirmarRedefinicaoSenha
);

export default router;
