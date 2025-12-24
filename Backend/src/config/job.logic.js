
const Job = require("../models/Job");

// Create a new Job
const createJob = async (data) => {
    try {
        const job = await Job.create(data);
        return job;
    } catch (error) {
        throw error;
    }
};

// Get all Jobs
const getAllJobs = async () => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        return jobs;
    } catch (error) {
        throw error;
    }
};

// Get Single Job by ID
const getSingleJob = async (id) => {
    try {
        const job = await Job.findById(id);
        return job;
    } catch (error) {
        throw error;
    }
};

// Update Job
const updateJob = async (id, data) => {
    try {
        const job = await Job.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
        return job;
    } catch (error) {
        throw error;
    }
};

// Delete Job
const deleteJob = async (id) => {
    try {
        const job = await Job.findByIdAndDelete(id);
        return job;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob,
};
