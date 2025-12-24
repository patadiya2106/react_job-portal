const { StatusCodes } = require("http-status-codes");
const { successResponse, errorResponse } = require("../utils/responseFormat");
const { MSG } = require("../utils/message");
const JobService = require("../services/job.service");
const moment = require("moment");

const jobService = new JobService();

exports.addJob = async (req, res) => {
    try {
        if (req.file) {
            req.body.company_logo = req.file.path;
        }

        req.body.created_at = moment().format("DD/MM/YYYY, h:mm:ss a");
        req.body.updated_at = moment().format("DD/MM/YYYY, h:mm:ss a");

        const job = await jobService.addJob(req.body);

        return res.json(
            successResponse(StatusCodes.CREATED, false, MSG.JOB_CREATED, job)
        );
    } catch (err) {
        console.error(err);
        return res.json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
        );
    }
};

exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await jobService.getAllJobs();
        return res.json(
            successResponse(StatusCodes.OK, false, MSG.JOBS_FETCH_SUCCESS, jobs)
        );
    } catch (err) {
        return res.json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
        );
    }
};

exports.getSingleJob = async (req, res) => {
    try {
        const job = await jobService.getSingleJob(req.params.jobId);

        if (!job) {
            return res.json(
                errorResponse(StatusCodes.BAD_REQUEST, true, MSG.JOB_NOT_FOUND)
            );
        }

        return res.json(
            successResponse(StatusCodes.OK, false, MSG.JOB_FETCH_SUCCESS, job)
        );
    } catch (err) {
        return res.json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
        );
    }
};

exports.updateJob = async (req, res) => {
    try {
        if (req.file) {
            req.body.company_logo = req.file.path;
        }

        req.body.updated_at = moment().format("DD/MM/YYYY, h:mm:ss a");

        const updatedJob = await jobService.updateJob(
            req.params.jobId,
            req.body
        );

        if (!updatedJob) {
            return res.json(
                errorResponse(StatusCodes.BAD_REQUEST, true, MSG.JOB_NOT_FOUND)
            );
        }

        return res.json(
            successResponse(StatusCodes.OK, false, MSG.JOB_UPDATED, updatedJob)
        );
    } catch (err) {
        return res.json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
        );
    }
};

exports.deleteJob = async (req, res) => {
    try {
        const deletedJob = await jobService.deleteJob(req.params.jobId);

        if (!deletedJob) {
            return res.json(
                errorResponse(StatusCodes.BAD_REQUEST, true, MSG.JOB_NOT_FOUND)
            );
        }

        return res.json(
            successResponse(StatusCodes.OK, false, MSG.JOB_DELETED, deletedJob)
        );
    } catch (err) {
        return res.json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, true, MSG.SERVER_ERROR)
        );
    }
};
