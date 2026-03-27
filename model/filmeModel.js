const pool = require('../db');

exports.findAll = async () => {
    const text = 'SELECT id, nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri FROM filmes ORDER BY id';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri) => {
    const text = 'INSERT INTO filmes (nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *';
    const values = [nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.update = async (id, nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri) => {
    const text = 'UPDATE filmes SET nomeOri = $1, nomeBr = $2, anoLanc = $3, lancamento = $4, sinopse = $5, duracao = $6, classificacao = $7, paisOri = $8, idiomaOri = $9 WHERE id = $10 RETURNING *';
    const values = [nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri, id];
    const result = await pool.query(text, values);
    return result.rows[0];
};

exports.delete = async (id) => {
    const text = 'DELETE FROM filmes WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};
