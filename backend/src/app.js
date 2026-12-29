import 'dotenv/config';
import express from "express";
import categoriaRouter from './routes/categoria.router.js';
import produtosRouter from './routes/produtos.router.js'
import { tratarErros } from './middlewares/tratarErros.js';
import helmet from 'helmet';
import cors from 'cors';
import {rateLimit} from 'express-rate-limit';
import conviteRouter from './routes/convite.router.js';
import authRouter from './routes/auth.router.js';
import recuperacaoSenhaRouter from './routes/recuperacaoSenha.router.js';




const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        mensagem: 'Muitas requisições. Tente novamente mais tarde.'
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
});



const app = express();

app.use(helmet())
app.use(cors({
    origin: process.env.FRONTEND_URL
}));
app.use(limiter);

app.use(express.json({limit: '10kb'}));


app.use('/categorias',categoriaRouter);
app.use('/produtos',produtosRouter)
app.use('/convites', conviteRouter);
app.use('/auth',authRouter);
app.use('/auth/recuperacao', recuperacaoSenhaRouter);


app.use(tratarErros)


export default app;