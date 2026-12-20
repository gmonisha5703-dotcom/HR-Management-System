const express = require("express");
const router = express.Router();

const {
    markAttendance,
    getAttendance
} = require("../controllers/attendanceController");

const protect = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", markAttendance);
router.get("/", getAttendance);

module.exports = router;
