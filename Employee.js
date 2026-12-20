const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    employeeId: {
        type: String,
        required: true,
        unique: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: String,
    department: String,
    designation: String,
    joiningDate: Date,
    salary: Number,
    status: {
        type: String,
        default: "Active"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Employee", employeeSchema);
