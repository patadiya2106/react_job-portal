const Job = require("../models/job.model");
const cloudinary = require("../config/cloudinary.config");

class JobService {

    async addJob(data) {
        return await Job.create(data);
    }

    async getAllJobs() {
        return await Job.find({});
    }

    async getSingleJob(id) {
        return await Job.findById(id);
    }

    async updateJob(id, data) {
        const job = await Job.findById(id);
        if (!job) return null;

        // delete old logo from cloudinary
        if (data.company_logo && job.company_logo) {
            try {
                const urlParts = job.company_logo.split("/");
                const filename = urlParts[urlParts.length - 1];
                const publicId = "Job-Portal/" + filename.split(".")[0];

                await cloudinary.uploader.destroy(publicId);
            } catch (err) {
                console.error("Cloudinary delete error:", err);
            }
        }

        return await Job.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteJob(id) {
        return await Job.findByIdAndDelete(id);
    }
}

module.exports = JobService;
