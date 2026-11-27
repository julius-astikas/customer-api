const Customer = require("../models/Customer");

// Retrieve all registered customers from the database.
const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve customers" });
  }
};

// Create and store a new customer in the database.
const createCustomer = async (req, res) => {
  try {
    const { name, email } = req.body;

    const customer = await Customer.create({
      name,
      email,
    });

    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: "Failed to create customer" });
  }
};

module.exports = {
  getAllCustomers,
  createCustomer,
};
