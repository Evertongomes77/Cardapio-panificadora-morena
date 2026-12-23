import {z} from 'zod';



export const categoriaSchema = z.object({
    nome: z.string('O nome da categoria é obrigatório.')
        .trim()
        .min(1, 'O nome da categoria é obrigatório.'),
        descricao: z.string().optional(),
        ordem: z.number().int().min(0,'A ordem precisa ser positiva.').optional()
});