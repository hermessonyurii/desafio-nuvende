// Importa as bibliotecas necessárias
const express = require('express');
const path = require('path');
require('dotenv').config();

// Importa o controller
const CobrancaController = require('./controllers/cobrancaController');

/**
 * SERVIDOR DA APLICAÇÃO
 * Este arquivo configura e inicia o servidor Express,
 * define as rotas e serve os arquivos HTML.
 */

const app = express();
const PORT = process.env.PORT || 3000;
const cobrancaController = new CobrancaController();

// Configurações do Express
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'views')));

// Rotas
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/api/login', (req, res) => {
    cobrancaController.login(req, res);
});

app.post('/api/cobranca', (req, res) => {
    cobrancaController.criar(req, res);
});

app.get('/api/cobranca/:txid', (req, res) => {
    cobrancaController.consultar(req, res);
});

// Inicialização do Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📝 Acesse no navegador para testar a aplicação`);
});

module.exports = app;
