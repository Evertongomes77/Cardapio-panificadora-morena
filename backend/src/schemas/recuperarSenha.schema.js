
import { z } from 'zod';

export const solicitarRecuperacaoSchema = z.object({
    email: z.email('Informe um e-mail válido.')
        .trim()
        .toLowerCase()
});

export const redefinirSenhaSchema = z.object({
    token: z.string().trim()
        .regex(/^[a-f0-9]{64}$/i, 'Token inválido.'),

    senha: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres.')
        .max(128, 'A senha deve ter no máximo 128 caracteres.')
});
