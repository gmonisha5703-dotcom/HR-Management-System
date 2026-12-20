const express = require("express");
const router = express.Router();

const {
    generateSalary,
    getSalaries
} = require("../controllers/salaryController");

router.post("/", generateSalary);
router.get("/", getSalaries);

module.exports = router;
