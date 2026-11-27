const express = require("express");
const {
  getAllCustomers,
  createCustomer,
} = require("../controllers/customerController");

const router = express.Router();

// Connect customer endpoints to their controller functions.
router.get("/", getAllCustomers);
router.post("/", createCustomer);

module.exports = router;
