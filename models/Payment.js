Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("payment", {
    id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    payment_methods: {
      type: DataTypes,
      STRING,
      allowNull: false,
    },
    ammount: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    payment_date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    payment_status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Payment.associate = (models) => {
    Payment.belongsTo(models.Order, { foreignKey: "orderId" });
  };

  return Payment;
};
