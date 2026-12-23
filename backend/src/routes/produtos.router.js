import { Router } from "express";
import { criarProduto } from "../controllers/produto.controller.js";
import { listarProdutos } from "../controllers/produto.controller.js";
import { listarProdutoId } from "../controllers/produto.controller.js";
import { editarProduto } from "../controllers/produto.controller.js";
import { deletarProduto } from "../controllers/produto.controller.js";
import { validarDados } from "../middlewares/validarDados.js";
import { produtoSchema } from "../schemas/produtos.schemas.js";


const router= Router()



router.post('/',validarDados(produtoSchema),criarProduto);
router.get('/', listarProdutos);
router.get('/:id',listarProdutoId);
router.put('/:id',validarDados(produtoSchema), editarProduto);
router.delete('/:id', deletarProduto);

export default router;