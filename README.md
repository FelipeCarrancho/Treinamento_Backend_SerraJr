# Room Management API

Este é um projeto de API desenvolvido como parte do treinamento de Backend da Serra Jr Engenharia. A API permite o gerenciamento de salas e usuários, com funcionalidades de autenticação e controle de acesso.

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Fastify](https://www.fastify.io/)
- [Prisma](https://www.prisma.io/)
- [MySQL](https://www.mysql.com/)
- [Zod](https://zod.dev/)
- [JWT](https://jwt.io/)

## 📋 Pré-requisitos

- Node.js
- MySQL
- NPM ou Yarn

## 🔧 Configuração do Ambiente

1. Clone o repositório:

```bash
git clone https://github.com/SerraJrEngenharia/Treinamento-Backend-Assessores.git
cd TreinamentoSemana2
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

- Crie um arquivo `.env` na raiz do projeto
- Adicione a seguinte variável com sua string de conexão do MySQL:

```env
DATABASE_URL="mysql://user:password@localhost:3306/database_name"
```

4. Execute as migrações do banco de dados:

```bash
npx prisma migrate dev
```

## 🚀 Executando o Projeto

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📚 Estrutura do Projeto

```
src/
├── generated/       # Arquivos gerados pelo Prisma
├── lib/            # Configurações e instâncias
├── routes/         # Rotas da API
└── utils/          # Utilitários e helpers
```

## 🔑 Modelos de Dados

### Room

- id: String (UUID)
- name: String
- capacidade: String
- local: String
- descrição: String

### User

- id: String (UUID)
- name: String
- email: String (único)
- password: String (hash)

## 🛣️ Rotas Disponíveis

- `POST /create-user` - Criar novo usuário
- `POST /login` - Autenticar usuário
- `GET /profile` - Obter perfil do usuário autenticado
- Rotas de controle de salas (consultar `roomControl.ts`)

## 🔒 Segurança

- Senhas são hasheadas usando bcrypt
- Autenticação via JWT
- Validação de dados usando Zod


---

Desenvolvido como parte do treinamento de Backend da Serra Jr Engenharia.
