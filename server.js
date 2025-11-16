import "dotenv/config";
import app from "./src/app.js";
import { sequelize } from "./src/config/database.js";

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Banco conectado com sucesso!");

    await sequelize.sync();   // ← CRIA TABELAS

    app.listen(PORT, () =>
      console.log(`Servidor rodando em http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("Erro ao conectar ao banco:", error);
  }
}

start();