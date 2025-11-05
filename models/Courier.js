Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("courier", {
    id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes,
      STRING,
      allowNull: false,
    },
    contact_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Courier.associate = (models) => {
    Courier.belongsTo(models.Order, { foreignKey: "orderId" });
  };

  return Courier;
};
