const db = require("../config/db");

// Mark Attendance
exports.markAttendance = async (req, res) => {
    try {
        const { employee_id, date, status } = req.body;

        if (!employee_id || !date || !status) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO attendance (employee_id, date, status)
             VALUES (?, ?, ?)`,
            [employee_id, date, status]
        );

        res.status(201).json({
            success: true,
            message: "Attendance marked successfully",
            attendanceId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Attendance
exports.getAttendance = async (req, res) => {
    try {
        const [records] = await db.query(
            `SELECT attendance.*, employees.name
             FROM attendance
             JOIN employees ON attendance.employee_id = employees.id
             ORDER BY attendance.date DESC`
        );

        res.json({
            success: true,
            data: records
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
