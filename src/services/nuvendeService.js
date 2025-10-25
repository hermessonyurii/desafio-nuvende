// Importa a biblioteca para fazer requisições HTTP
const axios = require('axios');
// Importa o módulo HTTPS do Node.js
const https = require('https');
// Importa as configurações do arquivo .env
require('dotenv').config();
// Importa biblioteca para gerar UUID (identificador único)
const { randomUUID } = require('crypto');

/**
 * SERVIÇO DE INTEGRAÇÃO COM A API NUVENDE
 * Esta classe é responsável por toda comunicação com a API da Nuvende.
 * Ela centraliza as chamadas de autenticação, criação e consulta de cobranças.
 */
class NuvendeService {

    constructor() {
        // URL base da API de homologação
        this.apiUrl = process.env.API_URL || 'https://api-h.nuvende.com.br';

        // Credenciais de autenticação
        this.clientId = process.env.CLIENT_ID;
        this.clientSecret = process.env.CLIENT_SECRET;
        // Cria a string de autenticação Basic (client_id:client_secret)
        const authString = `${this.clientId}:${this.clientSecret}`;
        this.basicAuth = Buffer.from(authString).toString('base64');

        // Dados para criação de cobranças
        this.chavePix = process.env.CHAVE_PIX;
        this.accountId = process.env.ACCOUNT_ID;

        // Token de autenticação (será preenchido após o login)
        this.token = null;

        // Agente HTTPS que aceita certificados auto-assinados (apenas para homologação)
        this.httpsAgent = new https.Agent({ rejectUnauthorized: false });
    }

    /**
     * Realiza autenticação na API da Nuvende
     * @returns {Promise<Object>} Retorna um objeto com sucesso e token
     */
    async fazerLogin() {
        try {
            console.log('🔐 Iniciando autenticação...');

            // Prepara os dados no formato application/x-www-form-urlencoded
            const params = new URLSearchParams();
            params.append('grant_type', 'client_credentials');
            params.append('scope', 'cob.write cob.read');

            // Faz requisição POST para obter o token
            const resposta = await axios.post(
                `${this.apiUrl}/api/v2/auth/login`,
                params.toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Authorization': `Basic ${this.basicAuth}`
                    },
                    httpsAgent: this.httpsAgent
                }
            );

            // Verifica se recebeu o token
            if (resposta.data && resposta.data.access_token) {
                // Armazena o token para uso posterior
                this.token = resposta.data.access_token;
                console.log('✅ Token recebido com sucesso!');
                return {
                    sucesso: true,
                    token: this.token,
                    mensagem: 'Login realizado com sucesso'
                };
            }
            throw new Error('Token não recebido na resposta');

        } catch (erro) {
            // Captura e retorna erro formatado
            console.error('❌ Erro no login:', erro.response?.data || erro.message);
            return {
                sucesso: false,
                mensagem: 'Erro ao fazer login: ' + (erro.response?.data?.message || erro.message)
            };
        }
    }

    /**
     * Cria uma nova cobrança PIX
     * @param {number} valor - Valor da cobrança em reais
     * @param {string} descricao - Descrição da cobrança
     * @returns {Promise<Object>} Retorna os dados da cobrança criada
     */
    async criarCobranca(valor, descricao) {
        try {
            if (!this.token) {
                throw new Error('Usuário não autenticado. Faça login primeiro.');
            }

            console.log('💰 Criando cobrança...');
            console.log('Valor:', valor, 'Descrição:', descricao);

            // Gera um TXID único para esta cobrança
            const txid = randomUUID().replace(/-/g, '').substring(0, 35);
            console.log('TXID gerado:', txid);

            // Prepara os dados da cobrança conforme documentação oficial da API
            const dadosCobranca = {
                chave: this.chavePix,
                solicitacaoPagador: descricao,
                nomeRecebedor: "Hermesson Yuri",
                calendario: { expiracao: 3600 },
                valor: {
                    original: parseFloat(valor).toFixed(2),
                    modalidadeAlteracao: 0
                },
                devedor: {
                    nome: "Cliente Teste",
                    cpf: "12345678901"
                }
            };

            console.log('Dados da cobrança:', JSON.stringify(dadosCobranca, null, 2));
            const url = `${this.apiUrl}/api/v2/cobranca/cob/${txid}`;
            console.log('URL:', url);
            console.log('Account-Id:', this.accountId);

            // Faz requisição PUT para criar a cobrança
            const resposta = await axios.put(
                url,
                dadosCobranca,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Account-Id': this.accountId,
                        'Authorization': `Bearer ${this.token}`
                    },
                    httpsAgent: this.httpsAgent
                }
            );

            console.log('✅ Cobrança criada com sucesso!');
            console.log('TXID:', resposta.data.txid);

            // Retorna os dados da cobrança criada
            return {
                sucesso: true,
                dados: {
                    id: resposta.data.txid,
                    qr_code: resposta.data.qrCode,
                    status: resposta.data.status,
                    amount: parseFloat(resposta.data.valor.original),
                    description: descricao,
                    expiracao: resposta.data.calendario.expiracao,
                    criacao: resposta.data.calendario.criacao
                },
                mensagem: 'Cobrança criada com sucesso'
            };

        } catch (erro) {
            console.error('❌ Erro ao criar cobrança:');
            console.error('Status:', erro.response?.status);
            console.error('Mensagem:', erro.response?.data);
            return {
                sucesso: false,
                mensagem: 'Erro ao criar cobrança: ' + (erro.response?.data?.message || erro.message)
            };
        }
    }

    /**
     * Consulta o status de uma cobrança específica
     * @param {string} txid - TXID da cobrança a ser consultada
     * @returns {Promise<Object>} Retorna os dados atualizados da cobrança
     */
    async consultarCobranca(txid) {
        try {
            if (!this.token) {
                throw new Error('Usuário não autenticado. Faça login primeiro.');
            }
            console.log('🔍 Consultando cobrança:', txid);

            // Faz requisição GET para consultar a cobrança
            const resposta = await axios.get(
                `${this.apiUrl}/api/v2/cobranca/cob/${txid}`,
                {
                    headers: {
                        'Accept': 'application/json',
                        'Account-Id': this.accountId,
                        'Authorization': `Bearer ${this.token}`
                    },
                    httpsAgent: this.httpsAgent
                }
            );

            console.log('✅ Status consultado:', resposta.data.status);
            return {
                sucesso: true,
                dados: {
                    id: resposta.data.txid,
                    qr_code: resposta.data.qrCode,
                    status: resposta.data.status,
                    amount: parseFloat(resposta.data.valor.original),
                    description: resposta.data.solicitacaoPagador,
                    expiracao: resposta.data.calendario.expiracao,
                    criacao: resposta.data.calendario.criacao
                },
                mensagem: 'Status consultado com sucesso'
            };

        } catch (erro) {
            console.error('❌ Erro ao consultar cobrança:', erro.response?.data || erro.message);
            return {
                sucesso: false,
                mensagem: 'Erro ao consultar cobrança: ' + (erro.response?.data?.message || erro.message)
            };
        }
    }
}

// Exporta a classe para ser usada em outros arquivos
module.exports = NuvendeService;
