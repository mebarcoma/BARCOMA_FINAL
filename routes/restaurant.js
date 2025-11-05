const express = require("express");
const router = (express = express.Router());

//import model
const { restaurant } = require("../models");

//routes
//add new restaurant
router.post("/new", async (req, res) => {
  try {
    //add new restaurant
    const restaurant = req.body;
    await restaurant.create(restaurant);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new restaurant",
    });
  }
});
//get allrestaurant
router.get("/", async (req, res) => {
  try {
    const listOfRestaurant = await Restaurant.findAll();
    res.status(200).json(listOfRestaurant);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving restaurant data",
      error,
    });
  }
});
module.exports = router;
