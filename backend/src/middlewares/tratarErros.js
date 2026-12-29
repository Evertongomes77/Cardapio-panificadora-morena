
import multer from 'multer';

export function tratarErros(error, req, res, next) {
    console.error(error);


    if (error.code === 'P2002') {
        return res.status(409).json({
            mensagem: 'Já existe um registro com esses dados.'
        });
    }

    if (error.code === 'P2003') {
        return res.status(409).json({
            mensagem: 'Não foi possível realizar a operação devido a um relacionamento existente ou inválido.'
        });
    }

    if (error.code === 'P2025') {
        return res.status(404).json({
            mensagem: 'Registro não encontrado.'
        });
    }


    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({
                mensagem: 'A imagem ultrapassa o limite de 5 MB.'
            });
        }

        return res.status(400).json({
            mensagem: 'Erro ao enviar a imagem.'
        });
    }


    if (
    Number.isInteger(error.statusCode) &&
    error.statusCode >= 400 &&
    error.statusCode < 500
) {
    return res.status(error.statusCode).json({
        mensagem: error.message
    });
}


    if (error.status === 413) {
        return res.status(413).json({
            mensagem: 'O tamanho dos dados enviados ultrapassa o limite permitido.'
        });
    }

    return res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
}
