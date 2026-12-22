import 'dotenv/config';
import express from "express";
import categoriaRouter from './routes/categoria.router.js';
import produtosRouter from './routes/produtos.router.js'




const app = express();
app.use(express.json());
app.use('/categorias',categoriaRouter);
app.use('/produtos',produtosRouter)


export default app;