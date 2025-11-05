Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("order_datials", {
    quantity: {
      type: DataTypes,
      STRING,
      allowNull: false,
    },
    current_price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  OrderDetails.associate = (models) => {
    OrderDetails.belongsTo(models.Order, { foreignKey: "orderId" });
    OrderDetails.belongsTo(models.MenuItem, { foreignKey: "menuItemId" });
  };

  return OrderDetails;
};
