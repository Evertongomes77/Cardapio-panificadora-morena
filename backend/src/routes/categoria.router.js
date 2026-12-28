import { Router } from "express";
import { cadastrarCategoria } from "../controllers/categoria.controller.js";
import { buscarCategoria } from "../controllers/categoria.controller.js";
import { editarCategoria } from "../controllers/categoria.controller.js";
import { excluirCategoria } from "../controllers/categoria.controller.js";
import { validarDados } from "../middlewares/validarDados.js";
import { categoriaSchema } from "../schemas/categoria.schemas.js";
import { autenticarAdmin } from "../middlewares/autenticarAdmin.js";




const router= Router();


router.post(
    '/',
    autenticarAdmin,
    validarDados(categoriaSchema),
    cadastrarCategoria
);

router.get('/', buscarCategoria);

router.put(
    '/:id',
    autenticarAdmin,
    validarDados(categoriaSchema),
    editarCategoria
);

router.delete(
    '/:id',
    autenticarAdmin,
    excluirCategoria
);



export default router;