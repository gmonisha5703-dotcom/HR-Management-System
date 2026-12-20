const db = require("../config/db");

// Get all employees
exports.getEmployees = async (req, res) => {
    try {
        const [employees] = await db.query(
            "SELECT * FROM employees ORDER BY id DESC"
        );

        res.json({ success: true, data: employees });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
    try {
        const [employees] = await db.query(
            "SELECT * FROM employees WHERE id = ?",
            [req.params.id]
        );

        if (employees.length === 0) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ success: true, data: employees[0] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add employee
exports.addEmployee = async (req, res) => {
    try {
        const { name, email, department, designation, salary } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const [result] = await db.query(
            `INSERT INTO employees
            (name, email, department, designation, salary)
            VALUES (?, ?, ?, ?, ?)`,
            [name, email, department, designation, salary]
        );

        res.status(201).json({
            success: true,
            message: "Employee added successfully",
            employeeId: result.insertId
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update employee
exports.updateEmployee = async (req, res) => {
    try {
        const { name, email, department, designation, salary } = req.body;

        const [result] = await db.query(
            `UPDATE employees
            SET name=?, email=?, department=?, designation=?, salary=?
            WHERE id=?`,
            [name, email, department, designation, salary, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ success: true, message: "Employee updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM employees WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ success: true, message: "Employee deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
