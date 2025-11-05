const express = require("express");
const router = (express = express.Router());

//import model
const { customer } = require("../models");

//routes
//add new customer
router.post("/new", async (req, res) => {
  try {
    //add new customer
    const customer = req.body;
    await customer.create(customer);
    res.status(200).send({
      message: "succesfull created",
      error,
    });
  } catch (error) {
    req.status(500).send({
      message: "an occured  during adding new customer",
    });
  }
});
//get all customer
router.get("/", async (req, res) => {
  try {
    const listOfCustomer = await Customer.findAll();
    res.status(200).json(listOfCustomer);
  } catch (error) {
    res.status(500).send({
      message: " an error  occured while retrieving customer data",
      error,
    });
  }
});
// update a customer
router.put("/", async (req, res) => {
  try {
    //get the id
    const id = req.params.id;
    const { name, type } = req.body;
    //update to the db
    const updatedCustomer = await customer.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(500).send({
      message: "sucessfully update",
      data: updateCustomer,
    });
  } catch (error) {
    res.status(500).send({
      message: " an error occured when updating customer record",
      error,
    });
  }
});

module.exports = router;
