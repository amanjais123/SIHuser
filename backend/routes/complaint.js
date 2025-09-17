// routes/complaintRoutes.js
import express from "express";
import { createComplaint } from "../controller/complaint.js";

const router = express.Router();

router.post("/complaints", createComplaint);

export default router;
