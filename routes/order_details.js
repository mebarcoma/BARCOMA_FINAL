const express = require("express");
const router = (express = express.Router());

//import model
const { order_details } = require("../models");

//routes
//add new order_details
router.post("/new", async (req, res) => {
  try {
    //add new order_details
    const order_details = req.body;
    await order_details.create(order_details);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new order_details",
    });
  }
});
//get all order_detailsr
router.get("/", async (req, res) => {
  try {
    const listOfOrder_details = await Order_details.findAll();
    res.status(200).json(listOfOrder_details);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving order_details data",
      error,
    });
  }
});
module.exports = router;
