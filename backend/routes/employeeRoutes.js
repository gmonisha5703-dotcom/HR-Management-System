const express = require("express");
const router = express.Router();

const {
    getEmployees,
    addEmployee
} = require("../controllers/employeeController");

// Get all employees
router.get("/", getEmployees);

// Add new employee
router.post("/", addEmployee);

module.exports = router;
