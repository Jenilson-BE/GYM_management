const { Sequelize } = require("sequelize");
const env = require("dotenv");
env.config();
const sequelize = new Sequelize(
        process.env.SQL_DATABASENAME, 
        process.env.SQL_USERNAME,
        process.env.SQL_PASSWORD,
            {
                host: "localhost",
                dialect: "mysql",
                logging: false, 
            }
);
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    process.exit(1);
  }
};

module.exports = {sequelize, connectDB }; 
