import { Router } from "express";

import {
    criarProduto,
    listarProdutos,
    listarProdutoId,
    editarProduto,
    deletarProduto
} from "../controllers/produto.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import { produtoSchema } from "../schemas/produtos.schemas.js";
import upload, { validarImagem } from "../middlewares/upload.js";
import { autenticarAdmin } from "../middlewares/autenticarAdmin.js";





const router = Router();

router.post(
    '/',
    autenticarAdmin,
    upload.single('imagem'),
    validarImagem,
    validarDados(produtoSchema),
    criarProduto
);

router.get('/', listarProdutos);
router.get('/:id', listarProdutoId);

router.put(
    '/:id',
    autenticarAdmin,
    upload.single('imagem'),
    validarImagem,
    validarDados(produtoSchema),
    editarProduto
);

router.delete(
    '/:id',
    autenticarAdmin,
    deletarProduto
);

export default router;