
import cron from 'node-cron';
import { limparConvitesExpirados } from '../services/convite.service.js';

export function iniciarLimpezaConvites() {
    cron.schedule(
        '0 3 * * *',
        async () => {
            try {
                const quantidade = await limparConvitesExpirados();

                console.log(
                    `[Limpeza de convites] ${quantidade} convite(s) removido(s).`
                );
            } catch (erro) {
                console.error(
                    '[Limpeza de convites] Erro:',
                    erro
                );
            }
        },
        {
            timezone: 'America/Porto_Velho'
        }
    );

    console.log('Limpeza automática de convites agendada para 03:00.');
}
