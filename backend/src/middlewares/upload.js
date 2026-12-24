import multer from 'multer';

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, arquivo, callback) => {
        const formatosPermitidos = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (formatosPermitidos.includes(arquivo.mimetype)) {
            callback(null, true);
        } else {
            callback(new Error('Formato de imagem não permitido.'));
        }
    }
});

export default upload;