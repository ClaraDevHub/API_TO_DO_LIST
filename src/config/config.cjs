require("dotenv").config();

module.exports = {
  development: {
    dialect: "sqlite",
    storage: process.env.DATABASE_STORAGE || "src/database/database.sqlite"
  }
};