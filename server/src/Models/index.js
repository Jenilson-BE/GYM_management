const { Sequelize, DataTypes } = require("sequelize");
const { sequelize } = require("../Database/connectDb"); 

const UserModel = require("./userModel");
const TrainerModel = require("./trainerModel");
const GymToolModel = require("./gymtoolModel");
const SupplementModel = require("./SupplementModel");

const User = UserModel(sequelize, DataTypes);
const Trainer = TrainerModel(sequelize, DataTypes);
const GymTool = GymToolModel(sequelize, DataTypes);
const Supplement = SupplementModel(sequelize, DataTypes);

const db = {
  sequelize,
  User,
  Trainer,
  GymTool,
  Supplement,
};

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

sequelize.sync({ force: false })
  .then(() => {
    console.log("✅ Database synced successfully!");
  })
  .catch((err) => {
    console.error("❌ Error syncing database:", err);
  });

module.exports = db;
