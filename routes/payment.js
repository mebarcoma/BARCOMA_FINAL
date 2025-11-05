const express = require("express");
const router = (express = express.Router());

//import model
const { payment } = require("../models");

//routes
//add new payment
router.post("/new", async (req, res) => {
  try {
    //add new payment
    const payment = req.body;
    await payment.create(payment);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new payment",
    });
  }
});
//get all payment
router.get("/", async (req, res) => {
  try {
    const listOfPayment = await Payment.findAll();
    res.status(200).json(listOfPayment);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving payment data",
      error,
    });
  }
});
module.exports = router;
