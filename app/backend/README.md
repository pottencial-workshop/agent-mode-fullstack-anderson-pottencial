# API de Produtos - Backend (TypeScript)

API RESTful para gerenciamento de produtos desenvolvida com Node.js, Express e TypeScript.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **TypeScript** - Tipagem estática
- **Jest** - Framework de testes
- **Supertest** - Testes de integração de APIs
- **CORS** - Habilitado para todos os hosts

## 📦 Estrutura do Projeto

```
app/backend/
├── package.json
├── tsconfig.json             # Configuração TypeScript
├── jest.config.js            # Configuração Jest
├── .gitignore
├── README.md
├── src/
│   ├── server.ts             # Ponto de entrada da aplicação
│   ├── types/
│   │   └── Product.ts        # Tipos e interfaces TypeScript
│   ├── data/
│   │   └── products.ts       # Dados mockados dos produtos
│   ├── routes/
│   │   └── products.ts       # Rotas dos produtos
│   ├── controllers/
│   │   └── productsController.ts  # Lógica dos endpoints
│   └── __tests__/
│       ├── products.test.ts           # Testes de integração
│       └── productsController.test.ts # Testes unitários
└── dist/                     # Código compilado (gerado após build)
```

## 🔧 Instalação

```bash
cd app/backend
npm install
```

## ▶️ Executar

### Modo desenvolvimento (com hot reload)
```bash
npm run dev
```

### Build para produção
```bash
npm run build
```

### Executar produção
```bash
npm start
```

### Executar testes
```bash
npm test
```

### Executar testes com watch
```bash
npm run test:watch
```

### Executar testes com coverage
```bash
npm run test:coverage
```

O servidor iniciará na porta **3000** por padrão.

## 📚 Endpoints

### 1. Listar todos os produtos
**GET** `/api/products`

Retorna todos os produtos cadastrados.

**Resposta de Sucesso (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "name": "Notebook Dell Inspiron",
      "price": 3500.00
    },
    {
      "id": 2,
      "name": "Mouse Logitech MX Master",
      "price": 350.00
    }
  ]
}
```

### 2. Buscar produto por ID
**GET** `/api/products/:id`

Busca um produto específico pelo seu ID.

**Parâmetros:**
- `id` (number) - ID do produto

**Exemplo:** `GET /api/products/1`

**Resposta de Sucesso (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Notebook Dell Inspiron",
    "price": 3500.00
  }
}
```

**Resposta de Erro (404):**
```json
{
  "success": false,
  "message": "Produto com ID 999 não encontrado"
}
```

### 3. Buscar produtos por nome
**GET** `/api/products/search?name=termo`

Busca produtos que contenham o termo fornecido no nome (case-insensitive).

**Query Parameters:**
- `name` (string, obrigatório) - Termo de busca

**Exemplo:** `GET /api/products/search?name=logitech`

**Resposta de Sucesso (200):**
```json
{
  "success": true,
  "count": 2,
  "searchTerm": "logitech",
  "data": [
    {
      "id": 2,
      "name": "Mouse Logitech MX Master",
      "price": 350.00
    },
    {
      "id": 5,
      "name": "Webcam Logitech C920",
      "price": 450.00
    }
  ]
}
```

**Resposta de Erro (400):**
```json
{
  "success": false,
  "message": "Parâmetro 'name' é obrigatório para a busca"
}
```

### 4. Health Check
**GET** `/health`

Verifica o status da API.

**Resposta (200):**
```json
{
  "status": "OK",
  "message": "API de Produtos está funcionando!"
}
```

### 5. Página Inicial
**GET** `/`

Retorna informações sobre a API e endpoints disponíveis.

**Resposta (200):**
```json
{
  "message": "Bem-vindo à API de Produtos",
  "endpoints": {
    "health": "/health",
    "allProducts": "/api/products",
    "productById": "/api/products/:id",
    "searchByName": "/api/products/search?name=termo"
  }
}
```

## 💾 Dados Mockados

A API contém 10 produtos mockados:

| ID | Nome | Preço |
|----|------|-------|
| 1 | Notebook Dell Inspiron | R$ 3.500,00 |
| 2 | Mouse Logitech MX Master | R$ 350,00 |
| 3 | Teclado Mecânico Keychron K2 | R$ 650,00 |
| 4 | Monitor LG UltraWide 29" | R$ 1.800,00 |
| 5 | Webcam Logitech C920 | R$ 450,00 |
| 6 | Headset HyperX Cloud II | R$ 550,00 |
| 7 | SSD Samsung 1TB | R$ 600,00 |
| 8 | Cadeira Gamer DXRacer | R$ 2.200,00 |
| 9 | Mousepad Gamer Grande | R$ 80,00 |
| 10 | Hub USB-C 7 portas | R$ 250,00 |

## 🔒 CORS

O CORS está configurado para aceitar requisições de qualquer origem (`origin: '*'`), conforme especificado nas diretrizes do projeto.

```typescript
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## 📘 TypeScript

O projeto utiliza TypeScript com configurações estritas:

### Interfaces Principais

```typescript
// Product
interface Product {
  id: number;
  name: string;
  price: number;
}

// ApiResponse (genérica)
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  searchTerm?: string;
  data?: T;
}
```

### Configuração TypeScript
- **Target**: ES2020
- **Module**: CommonJS
- **Strict mode**: Habilitado
- **Source Maps**: Habilitados
- **Type checking**: Estrito (noUnusedLocals, noUnusedParameters, noImplicitReturns)

## 🧪 Testes

A aplicação possui **cobertura completa de testes**:

### Testes de Integração (`products.test.ts`)
- ✅ Listagem de todos os produtos
- ✅ Busca por ID (sucesso e erro 404)
- ✅ Busca por nome (case-insensitive, parcial, erro 400)
- ✅ Verificação de CORS headers
- ✅ Health check
- ✅ Rota raiz

### Testes Unitários (`productsController.test.ts`)
- ✅ Controller de listagem
- ✅ Controller de busca por ID
- ✅ Controller de busca por nome
- ✅ Validações e tratamento de erros

### Executar Testes

```bash
# Rodar todos os testes
npm test

# Rodar testes em modo watch
npm run test:watch

# Gerar relatório de cobertura
npm run test:coverage
```

## 🌐 Exemplos de Uso

### Com curl

```bash
# Listar todos os produtos
curl http://localhost:3000/api/products

# Buscar produto por ID
curl http://localhost:3000/api/products/1

# Buscar produtos por nome
curl http://localhost:3000/api/products/search?name=logitech

# Health check
curl http://localhost:3000/health
```

### Com JavaScript/Fetch

```javascript
// Listar todos os produtos
fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => console.log(data));

// Buscar produto por ID
fetch('http://localhost:3000/api/products/5')
  .then(res => res.json())
  .then(data => console.log(data));

// Buscar produtos por nome
fetch('http://localhost:3000/api/products/search?name=samsung')
  .then(res => res.json())
  .then(data => console.log(data));
```

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor em modo desenvolvimento com hot reload |
| `npm run build` | Compila TypeScript para JavaScript |
| `npm start` | Executa a versão compilada |
| `npm test` | Executa todos os testes |
| `npm run test:watch` | Executa testes em modo watch |
| `npm run test:coverage` | Gera relatório de cobertura de testes |

## 🐛 Troubleshooting

### Porta 3000 já está em uso
Se a porta 3000 já estiver em uso, você pode alterar a porta através da variável de ambiente:

```bash
PORT=3001 npm run dev
```

### Problemas com dependências
Tente limpar o cache e reinstalar:

```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 Licença

ISC
