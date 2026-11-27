const { Sequelize } = require("sequelize");
const path = require("path");

// Store data in a local SQLite file to preserve it between server restarts.
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../../database.sqlite"),
  logging: false,
});

module.exports = sequelize;
