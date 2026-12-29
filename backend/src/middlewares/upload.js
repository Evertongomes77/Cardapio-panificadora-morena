
import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import sharp from 'sharp';

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
        fields: 10,
        fieldSize: 10 * 1024
    },

    fileFilter: (req, arquivo, callback) => {
        const formatosPermitidos = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!formatosPermitidos.includes(arquivo.mimetype)) {
            const erro = new Error('Formato de imagem não permitido.');
            erro.statusCode = 400;
            return callback(erro);
        }

        callback(null, true);
    }
});

export async function validarImagem(req, res, next) {
    try {
        if (!req.file) {
            return next();
        }

        const tipoArquivo = await fileTypeFromBuffer(req.file.buffer);


        const formatosPermitidos = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!tipoArquivo || !formatosPermitidos.includes(tipoArquivo.mime)) {
            return res.status(400).json({
                mensagem: 'O conteúdo do arquivo não é uma imagem JPEG, PNG ou WEBP válida.'
            });
        }

        req.file.mimetype = tipoArquivo.mime;
        const metadados = await sharp(req.file.buffer, {
            limitInputPixels: 36_000_000
        }).metadata();

        if (!metadados.width || !metadados.height) {
            return res.status(400).json({
                mensagem: 'Não foi possível identificar as dimensões da imagem.'
            });
        }

        if (metadados.width > 6000 || metadados.height > 6000) {
            return res.status(400).json({
                mensagem: 'A imagem ultrapassa as dimensões máximas permitidas.'
            });
        }

        next();
    } catch (error) {
        next(error);
    }
}

export default upload;
