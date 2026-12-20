const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Employee Routes
const employeeRoutes = require("./routes/employeeRoutes");

app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.json({
        project: "Enterprise HR Management System",
        status: "success"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
