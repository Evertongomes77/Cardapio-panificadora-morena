import { Router } from "express";
import { criarProduto } from "../controllers/produto.controller.js";
import { listarProdutos } from "../controllers/produto.controller.js";
import { listarProdutoId } from "../controllers/produto.controller.js";
import { editarProduto } from "../controllers/produto.controller.js";
import { deletarProduto } from "../controllers/produto.controller.js";



const router= Router()



router.post('/',criarProduto);
router.get('/', listarProdutos);
router.get('/:id',listarProdutoId);
router.put('/:id', editarProduto);
router.delete('/:id', deletarProduto);

export default router;