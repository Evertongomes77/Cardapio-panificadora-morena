import { Router } from "express";
import { cadastrarCategoria } from "../controllers/categoria.controller.js";
import buscarCategoria from "../controllers/buscarCategoria.controller.js";


const router= Router();


router.post('/', cadastrarCategoria);

router.get('/', buscarCategoria);



export default router;