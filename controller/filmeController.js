const filmeModel = require('../model/filmeModel');

exports.getAllFilmes = async (req, res) => {
    try {
        const filmes = await filmeModel.findAll();
        res.json(filmes);
    } catch (error) {
        console.error('Erro ao buscar filmes:', error);
        res.status(500).json({ error: 'Erro interno ao buscar o filme' });
    }
};

exports.createFilme = async (req, res) => {
    const {nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri} = req.body;

    if (!nomeOri || !nomeBr || !anoLanc || !lancamento || !sinopse || !duracao || !classificacao || !paisOri || !idiomaOri) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
        const newFilme = await filmeModel.create(nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri);
        res.status(201).json(newFilme);
    }catch (error) {
        console.error('Erro ao criar filme:', error);
        res.status(500).json({ error: 'Erro interno ao criar o filme' });
    }
};

exports.updateFilme = async (req, res) => {
    const id  = req.params.id;
    const { nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri } = req.body;

    if (!nomeOri || !nomeBr || !anoLanc || !lancamento || !sinopse || !duracao || !classificacao || !paisOri || !idiomaOri) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try {
        const updatedFilme = await filmeModel.update(id, nomeOri, nomeBr, anoLanc, lancamento, sinopse, duracao, classificacao, paisOri, idiomaOri);
        if (!updatedFilme) {
            return res.status(404).json({ error: 'Filme não encontrado' });
        }
        res.json(updatedFilme);
    } catch (error) {
        console.error('Erro ao atualizar filme:', error);
        res.status(500).json({ error: 'Erro interno ao atualizar o filme' });
    }
};

exports.deleteFilme = async (req, res) => {
    const id = req.params.id;

    try {
        const deletedFilme = await filmeModel.delete(id);

        if (!deletedFilme) {
            return res.status(404).json({ error: 'Filme não encontrado' });
        }
        res.json({ message: 'Filme deletado com sucesso', filme: deletedFilme });
    } catch (error) {
        console.error('Erro ao deletar filme:', error);
        res.status(500).json({ error: 'Erro interno ao deletar o filme' });
    }
};