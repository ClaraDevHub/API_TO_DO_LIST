import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Tarefa = sequelize.define("Tarefa", {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.STRING,
  },
  status: {
    type: DataTypes.ENUM("pendente", "em_andamento", "concluida"),
    allowNull: false,
    defaultValue: "pendente",
  },
});

export default Tarefa;
