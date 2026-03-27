const express = require('express');
const app = express();
const filmeRoutes = require('./routes/filmeRoutes');

app.use(express.json());
app.use('/filmes', filmeRoutes);

app.listen(4000, () => {
    console.log('Servidor rodando em http://localhost:4000/filmes');
});