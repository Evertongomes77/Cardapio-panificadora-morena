import resend from '../config/resend.js';

export async function enviarEmail({ destinatario, assunto, html }) {
    const { data, error } = await resend.emails.send({
        from: 'Panificadora Morena <onboarding@resend.dev>',
        to: destinatario,
        subject: assunto,
        html
    });

    if (error) {
        console.error('Erro ao enviar e-mail:', error);
        throw new Error('Não foi possível enviar o e-mail.');
    }

    return data;
}