import { Router } from "express";

import {
    getAllJobs,
    getSingleJob,
    createJob,
    editJob,
    removeJob
} from "../controllers/jobController.js";

const router = Router();

router.get("/", getAllJobs);

router.get("/:id", getSingleJob);

router.post("/", createJob);

router.put("/:id", editJob);

router.delete("/:id", removeJob);

export default router;