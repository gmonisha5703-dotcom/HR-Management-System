const db = require("../config/db");

// Generate Employee Salary
exports.generateSalary = async (req, res) => {
    try {
        const {
            employee_id,
            month,
            year,
            basic_salary,
            bonus,
            deductions
        } = req.body;

        if (!employee_id || !month || !year || basic_salary == null) {
            return res.status(400).json({
                success: false,
                message: "Required fields are missing"
            });
        }

        const net_salary =
            Number(basic_salary) +
            Number(bonus || 0) -
            Number(deductions || 0);

        if (net_salary < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid salary calculation"
            });
        }

        const [result] = await db.query(
            `INSERT INTO salaries
            (employee_id, month, year, basic_salary, bonus, deductions, net_salary)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                employee_id,
                month,
                year,
                basic_salary,
                bonus || 0,
                deductions || 0,
                net_salary
            ]
        );

        res.status(201).json({
            success: true,
            message: "Salary generated successfully",
            salaryId: result.insertId,
            net_salary
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Salary Records
exports.getSalaries = async (req, res) => {
    try {
        const [salaries] = await db.query(
            `SELECT salaries.*, employees.name
             FROM salaries
             JOIN employees ON salaries.employee_id = employees.id
             ORDER BY salaries.year DESC, salaries.id DESC`
        );

        res.json({
            success: true,
            data: salaries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
