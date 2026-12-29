import { z } from 'zod';

export const aceitarConviteSchema = z.object({
    token: z.string()
        .regex(/^[a-f0-9]{64}$/i, 'Token de convite inválido.'),

    nome: z.string()
        .trim()
        .min(2, 'O nome deve ter pelo menos 2 caracteres.')
        .max(100, 'O nome deve ter no máximo 100 caracteres.'),

    senha: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres.')
        .max(128, 'A senha deve ter no máximo 128 caracteres.')
});