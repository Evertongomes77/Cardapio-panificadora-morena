import { Readable } from 'node:stream';
import cloudinary from '../config/cloudinary.js';

export function enviarImagem(buffer) {
    return new Promise((resolve, reject) => {
        const envio = cloudinary.uploader.upload_stream(
            {
                folder: 'panificadora-morena/produtos',
                resource_type: 'image',
                transformation: [
                    {
                        width: 1200,
                        height: 1200,
                        crop: 'limit',
                        quality: 'auto',
                        fetch_format: 'auto'
                    }
                ]
            },
            (erro, resultado) => {
                if (erro) {
                    return reject(erro);
                }

                if (!resultado?.secure_url || !resultado?.public_id) {
                    return reject(new Error('O Cloudinary não retornou os dados da imagem.'));
                }

                resolve({
                    url: resultado.secure_url,
                    publicId: resultado.public_id
                });
            }
        );

        Readable.from([buffer]).pipe(envio);
    });
}