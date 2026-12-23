import {z} from 'zod';


export const produtoSchema = z.object({
    categoria_id: z.number('A categoria é obrigatória.')
        .int('A categoria deve ser um número inteiro.')
        .positive('Informe uma categoria válida.'),

    nome: z.string('O nome do produto é obrigatório.')
        .trim()
        .min(1, 'O nome do produto é obrigatório.'),

    descricao: z.string().optional(),

    preco: z.number('O preço do produto é obrigatório.')
        .positive('O preço deve ser maior que zero.'),

    imagem: z.string('A imagem do produto é obrigatória.')
        .trim()
        .min(1, 'A imagem do produto é obrigatória.'),

    ativo: z.boolean().optional(),

    ordem: z.number()
        .int('A ordem deve ser um número inteiro.')
        .min(0, 'A ordem não pode ser negativa.')
        .optional()
});