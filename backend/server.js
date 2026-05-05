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

// CADASTRAR PRODUTO
app.post('/produtos', (req, res) => {
    console.log("REQUISIÇÃO RECEBIDA");

    const { nome, quantidade } = req.body;

    const sql = "INSERT INTO produtos (nome, quantidade) VALUES (?, ?)";

    db.query(sql, [nome, quantidade], (err, result) => {
        if (err) {
            console.log(err);
            return res.json({ msg: "Erro ao cadastrar" });
        }

        res.json({ msg: "Produto cadastrado com sucesso!" });
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor rodando");
});
    console.log('Servidor rodando na porta 3000');
});// LISTAR PRODUTOS
app.get('/produtos', (req, res) => {
    const sql = "SELECT * FROM produtos";

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }

        res.json(result);
    });
});