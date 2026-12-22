import {z} from 'zod';



export const categoriaSchema = z.object({
    nome: z.string()
        .trim()
        .min(1, 'O nome da categoria é obrigatório.'),
        descricao: z.string().optional(),
        ordem: z.number().int().min(0).optional()
});