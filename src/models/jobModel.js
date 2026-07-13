import db from "../config/db.js";

// Get all jobs
export const getJobs = async () => {

    const [rows] = await db.query(
        "SELECT * FROM jobs"
    );

    return rows;
};

// Get a single job by ID
export const getJobById = async (id) => {

    const [rows] = await db.query(
        "SELECT * FROM jobs WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Insert a new job
export const insertJob = async (job) => {

    const {
        company,
        role,
        status,
        location,
        salary,
        applied_date
    } = job;

    const [result] = await db.query(
        `INSERT INTO jobs
        (company, role, status, location, salary, applied_date)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            company,
            role,
            status,
            location,
            salary,
            applied_date
        ]
    );

    return result;
};

// Update an existing job
export const updateJob = async (id, job) => {

    const {
        company,
        role,
        status,
        location,
        salary,
        applied_date
    } = job;

    const [result] = await db.query(
        `UPDATE jobs
        SET
            company = ?,
            role = ?,
            status = ?,
            location = ?,
            salary = ?,
            applied_date = ?
        WHERE id = ?`,
        [
            company,
            role,
            status,
            location,
            salary,
            applied_date,
            id
        ]
    );

    return result;
};

// Delete a job
export const deleteJob = async (id) => {

    const [result] = await db.query(
        "DELETE FROM jobs WHERE id = ?",
        [id]
    );

    return result;
};