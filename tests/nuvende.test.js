// Importa as bibliotecas de teste
const request = require('supertest');
const app = require('../src/server');
const NuvendeService = require('../src/services/nuvendeService');

/**
 * TESTES AUTOMATIZADOS
 * 
 * Estes testes verificam se todas as funcionalidades estão funcionando corretamente.
 */

// Aguarda um tempo entre os testes para não sobrecarregar a API
const aguardar = (ms) => new Promise(resolve => setTimeout(resolve, ms));

describe('Testes de Integração com API Nuvende', () => {

    let service;
    let chargeId;

    // Executado antes de todos os testes
    beforeAll(() => {
        service = new NuvendeService();
    });

    /**
     * Teste 1: Verificar se o serviço foi criado
     */
    test('Deve criar instância do serviço', () => {
        expect(service).toBeDefined();
        expect(service.apiUrl).toBe('https://api-h.nuvende.com.br');
    });

    /**
     * Teste 2: Fazer login na API
     */
    test('Deve fazer login com sucesso', async () => {
        const resultado = await service.fazerLogin();

        expect(resultado.sucesso).toBe(true);
        expect(resultado.token).toBeDefined();
        expect(service.token).not.toBeNull();

        await aguardar(1000);
    });

    /**
     * Teste 3: Criar cobrança PIX
     */
    test('Deve criar cobrança PIX', async () => {
        const resultado = await service.criarCobranca(10.50, 'Teste automatizado');

        expect(resultado.sucesso).toBe(true);
        expect(resultado.dados).toBeDefined();
        expect(resultado.dados.id).toBeDefined();
        expect(resultado.dados.qr_code).toBeDefined();

        // Salva o ID para usar no próximo teste
        chargeId = resultado.dados.id;

        await aguardar(1000);
    });

    /**
     * Teste 4: Consultar status da cobrança
     */
    test('Deve consultar status da cobrança', async () => {
        const resultado = await service.consultarCobranca(chargeId);

        expect(resultado.sucesso).toBe(true);
        expect(resultado.dados).toBeDefined();
        expect(resultado.dados.status).toBeDefined();

        await aguardar(1000);
    });

    /**
     * Teste 5: Verificar rota de login via HTTP
     */
    test('Deve fazer login via rota HTTP', async () => {
        const resposta = await request(app)
            .post('/api/login')
            .expect('Content-Type', /json/)
            .expect(200);

        expect(resposta.body.sucesso).toBe(true);

        await aguardar(1000);
    });
});
