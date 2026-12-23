import { Router } from "express";
import { cadastrarCategoria } from "../controllers/categoria.controller.js";
import { buscarCategoria } from "../controllers/categoria.controller.js";
import { editarCategoria } from "../controllers/categoria.controller.js";
import { excluirCategoria } from "../controllers/categoria.controller.js";
import { validarDados } from "../middlewares/validarDados.js";
import { categoriaSchema } from "../schemas/categoria.schemas.js";


const router= Router();


router.post('/',validarDados(categoriaSchema), cadastrarCategoria);
router.get('/', buscarCategoria);
router.put('/:id',validarDados(categoriaSchema),editarCategoria);
router.delete('/:id',excluirCategoria);



export default router;