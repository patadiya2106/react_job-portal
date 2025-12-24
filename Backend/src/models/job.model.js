const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
    job_title: { type: String, required: true },
    company_name: { type: String, required: true },
    job_type: { type: String }, // Full-time, Part-time, Internship
    experience: { type: Number }, // years
    vacancies: { type: Number },
    salary: { type: Number },
    location: { type: String },
    description: { type: String },
    company_logo: { type: String },
    created_at: { type: String },
    updated_at: { type: String },
});

module.exports = mongoose.model("Job", JobSchema, "Job");
