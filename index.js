const express = require(`express`);
const app = express();
const db = require("./models");
const customerRoutes = require("./customer");
const restaurantRoutes = require("./restaurant");
const menuItemRoutes = require("./menu_item");
const orderRoutes = require("./order");
const orderDetailsRoutes = require("./order_details");
const paymentRoutes = require("./payment");
const courierRoutes = require("./courier");

const PORT = 3005;

const db = require(`./models`);

db.sequelize.sync().then(() => {
  app.listen(PORT, () =>
    console.log(`Server Running at http:/localhost:$(PORT)`)
  );
});
