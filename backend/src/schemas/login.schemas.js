import { z } from 'zod';

export const loginSchema = z.object({
    email: z.email({
        error: 'Informe um e-mail válido.'
    }).trim().toLowerCase(),

    senha: z.string()
        .min(1, 'Informe sua senha.')
});