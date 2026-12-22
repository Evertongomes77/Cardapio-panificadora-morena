import 'dotenv/config';
import express from "express";
import categoriaRouter from './routes/categoria.router.js';



const app = express();
app.use(express.json());
app.use('/categorias',categoriaRouter);


export default app;