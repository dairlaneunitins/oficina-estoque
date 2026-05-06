const express = require('express');
const cors = require('cors');
const app = express();

const db = require('./db');

app.use(cors());
app.use(express.json());

// TESTE
app.get('/', (req, res) => {
    res.send('API funcionando!');
});

// CRIAR TABELA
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

// CADASTRAR PRODUTO
app.post('/produtos', async (req, res) => {
    const { nome, quantidade } = req.body;

    try {
        await db.query(
            'INSERT INTO produtos (nome, quantidade) VALUES ($1, $2)',
            [nome, quantidade]
        );

        res.json({ msg: "Produto cadastrado com sucesso!" });
    } catch (err) {
        console.log(err);
        res.json({ msg: "Erro ao cadastrar" });
    }
});

// LISTAR PRODUTOS
app.get('/produtos', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM produtos');
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.json([]);
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});