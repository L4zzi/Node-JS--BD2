require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

const port = process.env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME

});

db.connect((err) => {
if (err) {
console.error('Erro ao conectar ao banco de dados:', err);
return;
}
console.log('Conectado ao banco de dados MySQL com sucesso!');
});


// Rota para receber os dados do formulário e inserir no banco
app.post('/cadastrar', (req, res) => {
const { nome, email } = req.body;
const sql = 'INSERT INTO usuario (nome, email) VALUES (?, ?)';
db.query(sql, [nome, email], (err, result) => {
if (err) {
console.error('Erro ao salvar no banco:', err);
// Verifica se o erro é de email duplicado (UNIQUE)
if(err.code === 'ER_DUP_ENTRY') {
return res.status(400).send('<h3>Este e-mail já está cadastrado.</h3><a href="/">Voltar</a>');
}
return res.status(500).send('<h3>Erro interno no servidor.</h3><a href="/">Voltar</a>');
}
res.send('<h2>Cadastro realizado com sucesso!</h2><a href="/">Voltar</a>');
});
});
// Iniciar o servidor
app.listen(port, () => {
console.log(`Servidor rodando em: http://localhost:${port}`);
});