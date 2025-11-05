Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("order", {
    id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    date: {
      type: DataTypes,
      STRING,
      allowNull: false,
    },
    time: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    total_ammount: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    delivery_address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Order.associate = (models) => {
    Order.belongsTo(models.Customer, { foreignKey: "customerId" });
    Order.hasMany(models.OrderDetails, { foreignKey: "orderId" });
    Order.hasOne(models.Payment, { foreignKey: "orderId" });
    Order.hasOne(models.Courier, { foreignKey: "orderId" });
  };
  return Order;
};
