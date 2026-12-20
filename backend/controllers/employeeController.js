const db = require("../config/db");

// Get all employees
exports.getEmployees = async (req, res) => {
    try {
        const [employees] = await db.query(
            "SELECT * FROM employees ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            data: employees
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add employee
exports.addEmployee = async (req, res) => {
    try {
        const { name, email, department, designation, salary } = req.body;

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
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
