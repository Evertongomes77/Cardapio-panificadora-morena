import cron from 'node-cron';
import { limparSessoes } from '../services/sessao.service.js';

export function iniciarLimpezaSessoes() {
    cron.schedule(
        '0 3 * * *',
        async () => {
            try {
                const quantidade = await limparSessoes();

                console.log(
                    `[Limpeza de sessões] ${quantidade} sessão(ões) removida(s).`
                );
            } catch (erro) {
                console.error('[Limpeza de sessões] Erro:', erro);
            }
        },
        {
            timezone: 'America/Porto_Velho'
        }
    );

    console.log('Limpeza automática de sessões agendada para 03:00.');
}