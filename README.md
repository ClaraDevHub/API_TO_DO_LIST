## Sobre o projeto

A API To-Do List é uma aplicação desenvolvida em Node.js utilizando Express e Sequelize, permitindo o gerenciamento completo de tarefas (CRUD – Criar, Ler, Atualizar e Deletar).

O projeto utiliza SQLite como banco de dados local e segue boas práticas de arquitetura, como MVC (Model–View–Controller), separação de responsabilidades e middlewares dedicados para validação de dados e tratamento de erros.


### Funcionalidades principais

- Criar novas tarefas com título, descrição e status.

- Listar todas as tarefas cadastradas.

- Buscar uma tarefa específica pelo ID.

- Atualizar completamente uma tarefa.

- Atualizar apenas o status da tarefa.

- Deletar uma tarefa.

- Middleware para validação de campos obrigatórios.

- Middleware global de tratamento de erros.


### Tecnologias utilizadas

- **Node.js** — Ambiente de execução JavaScript.

- **Express.js** — Criação de rotas e servidor HTTP.

- **Sequelize** — ORM para gerenciamento do banco.

- **SQLite** — Banco de dados leve e ideal para desenvolvimento local.

- **dotenv** — Manipulação de variáveis de ambiente.

- **nodemon** — Recarga automática durante o desenvolvimento.

- **sequelize-cli** — Criação e gerenciamento de migrations.

TO-DO-LIST/
├── src/
│   ├── app.js
│   ├── config/
│   │   ├── config.cjs
│   │   └── database.js
│   ├── controllers/
│   │   └── TarefaController.js
│   ├── database/
│   │   ├── migrations/
│   │   └── database.sqlite/
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── validarTarefa.js
│   ├── models/
│   │   └── tarefa.js
│   ├── routes/
│   │   └── tarefaRoutes.js
│   └── service/
│       └── tarefaService.js
├── .env
├── .env.example
├── .gitignore
├── .sequelizerc
├── package.json
├── package-lock.json
├── server.js
└── README.md

## Autor

Desenvolvido por **Clara Roosenvelt**