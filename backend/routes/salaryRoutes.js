const express = require("express");
const router = express.Router();

const {
    generateSalary,
    getSalaries
} = require("../controllers/salaryController");

const protect = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", generateSalary);
router.get("/", getSalaries);

module.exports = router;
