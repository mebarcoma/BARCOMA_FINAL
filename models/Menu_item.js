Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("menu_item", {
    id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes,
      STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    discription: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  MenuItem.associate = (models) => {
    MenuItem.belongsTo(models.Restaurant, { foreignKey: "restaurantId" });
    MenuItem.hasMany(models.OrderDetails, { foreignKey: "menuItemId" });
  };

  return MenuItem;
};
