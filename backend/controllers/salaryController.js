const Salary = require("../models/Salary");

// Generate Salary
exports.generateSalary = async (req, res) => {
    try {
        const { basicSalary, bonus = 0, deductions = 0 } = req.body;

        const netSalary = Number(basicSalary) + Number(bonus) - Number(deductions);

        const salary = await Salary.create({
            ...req.body,
            netSalary
        });

        res.status(201).json({
            message: "Salary generated successfully",
            salary
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get All Salaries
exports.getSalaries = async (req, res) => {
    try {
        const salaries = await Salary.find()
            .populate("employeeId", "firstName lastName email")
            .sort({ year: -1, month: -1 });

        res.status(200).json(salaries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
