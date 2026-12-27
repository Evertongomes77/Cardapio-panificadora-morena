import argon2 from 'argon2';

export async function gerarHashSenha(senha) {
    return await argon2.hash(senha, {
        type: argon2.argon2id
    });
}

export async function verificarSenha(hash, senha) {
    return await argon2.verify(hash, senha);
}