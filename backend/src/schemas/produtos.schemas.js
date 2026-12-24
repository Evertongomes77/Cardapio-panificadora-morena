import { z } from 'zod';

export const produtoSchema = z.object({
    categoria_id: z.coerce.number()
        .int('A categoria deve ser um número inteiro.')
        .positive('Informe uma categoria válida.'),

    nome: z.string()
        .trim()
        .min(1, 'O nome do produto é obrigatório.'),

    descricao: z.string().optional(),

    preco: z.coerce.number()
        .positive('O preço deve ser maior que zero.'),

    ativo: z.preprocess(
        (valor) => {
            if (valor === 'true') return true;
            if (valor === 'false') return false;
            return valor;
        },
        z.boolean().optional()
    ),

    ordem: z.coerce.number()
        .int('A ordem deve ser um número inteiro.')
        .min(0, 'A ordem não pode ser negativa.')
        .optional()
});