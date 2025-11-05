const express = require("express");
const router = (express = express.Router());

//import model
const { courier } = require("../models");

//routes
//add new courier
router.post("/new", async (req, res) => {
  try {
    //add new courier
    const courier = req.body;
    await courier.create(courier);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new courier",
    });
  }
});
//get all courier
router.get("/", async (req, res) => {
  try {
    const listOfCourier = await Courier.findAll();
    res.status(200).json(listOfCourier);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving courier data",
      error,
    });
  }
});
module.exports = router;
