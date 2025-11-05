const express = require("express");
const router = (express = express.Router());

//import model
const { menu_item } = require("../models");

//routes
//add new menu_item
router.post("/new", async (req, res) => {
  try {
    //add new  menu_item
    const menu_item = req.body;
    await menu_item.create(menu_item);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new menu_item",
    });
  }
});
//get all menu_item
router.get("/", async (req, res) => {
  try {
    const listOfMenu_item = await Menu_item.findAll();
    res.status(200).json(listOfMenu_item);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving menu_item data",
      error,
    });
  }
});
module.exports = router;
