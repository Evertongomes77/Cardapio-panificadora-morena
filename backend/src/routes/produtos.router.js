import { Router } from "express";

import {
    criarProduto,
    listarProdutos,
    listarProdutoId,
    editarProduto,
    deletarProduto
} from "../controllers/produto.controller.js";

import { validarDados } from "../middlewares/validarDados.js";
import upload from "../middlewares/upload.js";

import { produtoSchema } from "../schemas/produtos.schemas.js";

const router = Router();

router.post(
    '/',
    upload.single('imagem'),
    validarDados(produtoSchema),
    criarProduto
);

router.get('/', listarProdutos);
router.get('/:id', listarProdutoId);

router.put(
    '/:id',
    upload.single('imagem'),
    validarDados(produtoSchema),
    editarProduto
);

router.delete('/:id', deletarProduto);

export default router;