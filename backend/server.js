const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('API funcionando!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});const db = require('./db');

app.get('/criar-tabela', async (req, res) => {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS produtos (
                id SERIAL PRIMARY KEY,
                nome VARCHAR(100),
                quantidade INT
            );
        `);

        res.send("Tabela criada com sucesso!");
    } catch (err) {
        console.log(err);
        res.send("Erro ao criar tabela");
    }
});