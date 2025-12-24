
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
        },
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },
        location: {
            type: String,
            required: [true, "Job location is required"],
            trim: true,
        },
        salary: {
            type: Number,
            required: [true, "Salary is required"],
        },
        description: {
            type: String,
            required: [true, "Job description is required"],
        },
        image: {
            type: String,
            required: false,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
