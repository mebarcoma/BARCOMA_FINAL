Module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("customer", {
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
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Customer.associate = (models) => {
    Customer.hasMany(models.Order, { foreignKey: "customerId" });
  };
  return Customer;
};
