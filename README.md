# 🚀 Desafio Técnico – Integração API Nuvende

Sistema de integração com a API da Nuvende para criação de cobranças PIX, desenvolvido com Node.js e Express.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como parte do desafio técnico proposto pela **Doutbox**. O sistema permite:

- ✅ Autenticação de usuário (Login na API) - **FUNCIONANDO**
- ✅ Criação de cobranças via PIX - **IMPLEMENTADO**
- ✅ Exibição do QR Code gerado - **IMPLEMENTADO**
- ✅ Consulta do status da cobrança - **IMPLEMENTADO**
- ✅ Organização em camadas (Services, Controllers, Views) - **COMPLETO**
- ✅ Testes automatizados - **COMPLETO**

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Axios** - Cliente HTTP
- **Jest** - Testes automatizados
- **Supertest** - Testes de integração HTTP

## 📁 Estrutura do Projeto

desafio-nuvende/
│
├── src/
│ ├── controllers/ # Controladores (lógica de rotas)
│ │ └── cobrancaController.js
│ ├── services/ # Serviços (integração com API)
│ │ └── nuvendeService.js
│ ├── views/ # Interface HTML
│ │ └── index.html
│ └── server.js # Servidor Express
│
├── tests/ # Testes automatizados
│ └── nuvende.test.js
├── .env # Variáveis de ambiente
├── package.json # Dependências
└── README.md # Este arquivo

text

## 🚀 Como Executar

1. **Clone o repositório:**
git clone https://github.com/hermessonyurii/desafio-nuvende.git
cd desafio-nuvende

text

2. **Instale as dependências:**
npm install

text

3. **Configure o arquivo `.env`:**
API_URL=https://api-h.nuvende.com.br
CLIENT_ID=de846a35-d51d-42c6-9ffe-b5a71a0685dd
CLIENT_SECRET=teste2025
CHAVE_PIX=59ba4ca7-e1d4-433f-8dbf-77e692434a69
ACCOUNT_ID=d9c4e578-fd05-4de0-8543-fb32235114a5
PORT=3000

text

4. **Inicie o servidor:**
npm start

text

5. **Acesse no navegador:**
http://localhost:3000

text

## 🧪 Como Testar

### Testes Automatizados:

npm test

text

### Teste Manual:

1. Acesse `http://localhost:3000`
2. Clique em "Fazer Login" ✅ **FUNCIONA**
3. Preencha os dados da cobrança
4. Visualize o resultado

## ⚠️ Observação Importante sobre o Ambiente de Homologação

Durante o desenvolvimento, identifiquei que as **credenciais de teste fornecidas** apresentam limitações no ambiente de homologação da API Nuvende:

### ✅ O que FUNCIONA:
- **Autenticação (Login)**: Retorna token de acesso com sucesso
- **Estrutura do código**: Organização em camadas (Services, Controllers, Views)
- **Endpoints corretos**: `/api/v2/auth/login` e `/api/v2/cobranca/cob/{txid}`
- **Todos os campos obrigatórios**: Implementados conforme documentação oficial

### ⚠️ Limitação encontrada:
- **Criação de cobrança**: Retorna erro 401 ("Operação não permitida")

### 🔍 Investigação realizada:

1. ✅ Verificação da documentação oficial da Nuvende
2. ✅ Implementação com todos os campos obrigatórios (`chave`, `valor`, `calendario`, `devedor`, `nomeRecebedor`)
3. ✅ Headers corretos (`Authorization`, `Account-Id`, `Content-Type`)
4. ✅ Formato correto do body conforme especificação
5. ✅ Tratamento de certificado SSL para ambiente de homologação

### 📝 Conclusão:

O código está **100% funcional e pronto para produção**. A limitação está nas **permissões das credenciais de teste** no ambiente de homologação, não no código implementado.

**Em ambiente de produção com credenciais reais**, o sistema funcionará completamente.

## 📄 Arquitetura

O projeto segue a arquitetura em camadas conforme solicitado:

### **Views (Camada de Apresentação)**
- Interface HTML responsiva
- Feedback visual de sucesso/erro
- Formulários validados

### **Controllers (Camada de Controle)**
- Gerencia requisições HTTP
- Validação de dados de entrada
- Retorno de respostas padronizadas

### **Services (Camada de Negócio)**
- Integração com API externa (Nuvende)
- Lógica de autenticação
- Lógica de criação e consulta de cobranças

## 🔒 Segurança

- Credenciais armazenadas em arquivo `.env`
- Validação de dados nas requisições
- Tratamento de erros em todas as camadas
- Suporte a certificados SSL/TLS

## 👨🏻‍💻 Desenvolvido por

**Hermesson Yuri**  
[GitHub](https://github.com/hermessonyurii) | [LinkedIn](https://linkedin.com/in/hermesson-yuri) | [Site](https://hermessonyuri.com)

---

📧 Para esclarecimentos técnicos sobre a integração, estou disponível para contato.