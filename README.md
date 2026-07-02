# VIBI

VIBI e um projeto simples para praticar conceitos basicos de IA em uma aplicacao web.

Nesta primeira versao, o usuario cadastra gostos pessoais e conversa com um chat inicial do VIBI. A resposta do chat ainda e simulada no backend Java, mas a estrutura ja esta preparada para trocar por uma chamada real para uma API de IA.

## Stack

- Frontend: React + Vite + TypeScript
- Backend: Java + Spring Boot
- Comunicacao: REST API
- Banco: memoria por enquanto
- IA: proximo passo com OpenAI API

## Estrutura

```txt
vibi/
├── frontend/
└── backend/
```

## Rodar o frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend abre em:

```txt
http://localhost:5173
```

## Rodar o backend

```bash
cd backend
mvn spring-boot:run
```

O backend abre em:

```txt
http://localhost:8080
```

## Rotas iniciais

```txt
GET  /api/tastes
POST /api/tastes
POST /api/chat
```

## Proximos passos

1. Conectar o chat com uma API real de IA.
2. Criar variavel de ambiente para a chave da API.
3. Salvar os gostos em banco H2.
4. Melhorar o prompt do VIBI.
5. Adicionar resposta estruturada para recomendacoes.
