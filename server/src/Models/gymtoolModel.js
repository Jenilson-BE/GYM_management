// models/GymTool.js
module.exports = (sequelize, DataTypes) => {
  const GymTool = sequelize.define("GymTool", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 0,
      },
    },
    conduction: {
      type: DataTypes.STRING, // You can change to BOOLEAN or ENUM depending on usage
      allowNull: false,
    },
  });

  return GymTool;
};
