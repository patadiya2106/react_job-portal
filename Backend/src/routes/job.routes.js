const express = require("express");
const multer = require("multer");
const { storage } = require("../config/cloudinary.config");
const {
    addJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob
} = require("../controllers/job.controller");

const upload = multer({ storage });
const route = express.Router();

route.post("/", upload.single("company_logo"), addJob);
route.get("/", getAllJobs);
route.get("/:jobId", getSingleJob);
route.put("/:jobId", upload.single("company_logo"), updateJob);
route.delete("/:jobId", deleteJob);

module.exports = route;
