const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  "mydatabase", // DB name
  "root", // DB user
  "root1234", // DB password
  {
    host: "localhost",
    port: 3306,
    dialect: "mysql",
    logging: false,
  }
);

// TEST connection
sequelize
  .authenticate()
  .then(() => console.log("Sequelize connected  successfully"))
  .catch((err) => console.log("DB Error: ", err));

module.exports = sequelize;
