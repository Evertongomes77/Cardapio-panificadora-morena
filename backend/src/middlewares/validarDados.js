

export function validarDados(schema) {
    return (req, res, next) => {
        const resultado = schema.safeParse(req.body);

        if (!resultado.success) {
            return res.status(400).json({
                mensagem: 'Dados inválidos.',
                erros: resultado.error.issues
            });
        }

        req.body = resultado.data;
        next();
    };
}