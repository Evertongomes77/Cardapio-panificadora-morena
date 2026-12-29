import app from "./app.js";
import { iniciarLimpezaConvites } from "./jobs/limparConvite.job.js";
import { iniciarLimpezaSessoes } from "./jobs/limparSessoes.job.js";




app.listen(3000, ()=>{
    console.log('Servidor rodando na porta 3000');
    iniciarLimpezaConvites();
    iniciarLimpezaSessoes();
});