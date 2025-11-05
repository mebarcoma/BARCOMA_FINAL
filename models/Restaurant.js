const { STRING } = require("sequelize");

Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("restaurant", {
    id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cuisinetype: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Restaurant.associate = (models) => {
    Restaurant.hasMany(models.MenuItem, { foreignKey: "restaurantId" });
  };

  return Restaurant;
};
