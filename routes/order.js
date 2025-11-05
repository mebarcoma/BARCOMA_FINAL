const express = require("express");
const router = (express = express.Router());

//import model
const { order } = require("../models");

//routes
//add new order
router.post("/new", async (req, res) => {
  try {
    //add new order
    const order = req.body;
    await order.create(customer);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new order",
    });
  }
});
//get all order
router.get("/", async (req, res) => {
  try {
    const listOfOrder = await Order.findAll();
    res.status(200).json(listOfOrder);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving order data",
      error,
    });
  }
});
module.exports = router;
