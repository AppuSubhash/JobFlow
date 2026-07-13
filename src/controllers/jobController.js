import {
    getJobs,
    getJobById,
    insertJob,
    updateJob,
    deleteJob
} from "../models/jobModel.js";

// Get all jobs
export const getAllJobs = async (req, res) => {

    const jobs = await getJobs();

    res.status(200).json(jobs);
};

// Get single job
export const getSingleJob = async (req, res) => {

    const id = req.params.id;

    const job = await getJobById(id);

    if (!job) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    res.status(200).json(job);
};

// Create job
export const createJob = async (req, res) => {

    const {
        company,
        role,
        status
    } = req.body;

    if (!company || !role || !status) {
        return res.status(400).json({
            success: false,
            message: "Company, Role and Status are required"
        });
    }

    const result = await insertJob(req.body);

    res.status(201).json({
        success: true,
        message: "Job created successfully",
        data: {
            id: result.insertId,
            ...req.body
        }
    });
};

// Update job
export const editJob = async (req, res) => {

    const id = req.params.id;

    const {
        company,
        role,
        status
    } = req.body;

    if (!company || !role || !status) {
        return res.status(400).json({
            success: false,
            message: "Company, Role and Status are required"
        });
    }

    const result = await updateJob(id, req.body);

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Job updated successfully"
    });
};

// Delete job
export const removeJob = async (req, res) => {

    const id = req.params.id;

    const result = await deleteJob(id);

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Job deleted successfully"
    });
};