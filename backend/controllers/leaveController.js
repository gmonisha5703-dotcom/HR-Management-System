const db = require("../config/db");

// Apply for Leave
exports.applyLeave = async (req, res) => {
    try {
        const { employee_id, start_date, end_date, reason } = req.body;

        if (!employee_id || !start_date || !end_date || !reason) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO leaves
            (employee_id, start_date, end_date, reason)
            VALUES (?, ?, ?, ?)`,
            [employee_id, start_date, end_date, reason]
        );

        res.status(201).json({
            success: true,
            message: "Leave application submitted",
            leaveId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// View All Leave Applications
exports.getLeaves = async (req, res) => {
    try {
        const [leaves] = await db.query(
            `SELECT leaves.*, employees.name
             FROM leaves
             JOIN employees ON leaves.employee_id = employees.id
             ORDER BY leaves.id DESC`
        );

        res.json({
            success: true,
            data: leaves
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Approve or Reject Leave
exports.updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid leave status"
            });
        }

        const [result] = await db.query(
            "UPDATE leaves SET status = ? WHERE id = ?",
            [status, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Leave application not found"
            });
        }

        res.json({
            success: true,
            message: `Leave ${status.toLowerCase()} successfully`
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
