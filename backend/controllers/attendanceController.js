const Attendance = require("../models/Attendance");

// Mark Attendance
exports.markAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.create(req.body);

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get All Attendance
exports.getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate("employeeId", "firstName lastName email")
            .sort({ date: -1 });

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
