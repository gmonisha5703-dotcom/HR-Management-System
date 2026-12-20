const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    checkIn: String,
    checkOut: String,
    status: {
        type: String,
        enum: ["Present", "Absent", "Late", "Half-Day"],
        default: "Present"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Attendance", attendanceSchema);
