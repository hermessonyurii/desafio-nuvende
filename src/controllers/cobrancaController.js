// Importa o serviço da Nuvende
const NuvendeService = require('../services/nuvendeService');

/**
 * CONTROLLER DE COBRANÇAS
 * 
 * Esta classe gerencia as requisições HTTP e conecta as views com o serviço.
 * É a camada intermediária entre a interface (views) e a lógica de negócio (services).
 */
class CobrancaController {

    constructor() {
        // Cria uma instância do serviço
        this.nuvendeService = new NuvendeService();
    }

    /**
     * Processa a requisição de login
     * 
     * @param {Object} req - Objeto de requisição do Express
     * @param {Object} res - Objeto de resposta do Express
     */
    async login(req, res) {
        try {
            // Chama o serviço para fazer login
            const resultado = await this.nuvendeService.fazerLogin();

            // Retorna o resultado em formato JSON
            res.json(resultado);

        } catch (erro) {
            // Em caso de erro, retorna status 500
            console.error('Erro no controller de login:', erro);
            res.status(500).json({
                sucesso: false,
                mensagem: 'Erro interno no servidor'
            });
        }
    }

    /**
     * Processa a requisição de criação de cobrança
     * 
     * @param {Object} req - Objeto de requisição do Express
     * @param {Object} res - Objeto de resposta do Express
     */
    async criar(req, res) {
        try {
            // Extrai os dados do corpo da requisição
            const { valor, descricao } = req.body;

            // Valida se os campos foram preenchidos
            if (!valor || !descricao) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'Valor e descrição são obrigatórios'
                });
            }

            // Chama o serviço para criar a cobrança
            const resultado = await this.nuvendeService.criarCobranca(valor, descricao);

            // Retorna o resultado em formato JSON
            res.json(resultado);

        } catch (erro) {
            // Em caso de erro, retorna status 500
            console.error('Erro no controller de criação:', erro);
            res.status(500).json({
                sucesso: false,
                mensagem: 'Erro interno no servidor'
            });
        }
    }

    /**
     * Processa a requisição de consulta de status
     * 
     * @param {Object} req - Objeto de requisição do Express
     * @param {Object} res - Objeto de resposta do Express
     */
    async consultar(req, res) {
        try {
            // Extrai o ID da cobrança dos parâmetros da URL
            const { chargeId } = req.params;

            // Valida se o ID foi fornecido
            if (!chargeId) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: 'ID da cobrança é obrigatório'
                });
            }

            // Chama o serviço para consultar a cobrança
            const resultado = await this.nuvendeService.consultarCobranca(chargeId);

            // Retorna o resultado em formato JSON
            res.json(resultado);

        } catch (erro) {
            // Em caso de erro, retorna status 500
            console.error('Erro no controller de consulta:', erro);
            res.status(500).json({
                sucesso: false,
                mensagem: 'Erro interno no servidor'
            });
        }
    }
}

// Exporta a classe para ser usada no servidor
module.exports = CobrancaController;
