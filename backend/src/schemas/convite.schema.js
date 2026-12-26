import { z } from 'zod';

export const conviteSchema = z.object({
    email: z.email({
        error: 'Informe um e-mail válido.'
    })
    .trim()
    .toLowerCase()
});