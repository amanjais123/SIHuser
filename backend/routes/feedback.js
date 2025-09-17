import express from "express";
import { createFeedback } from "../controller/feedback.js";

const router = express.Router();

router.post("/feedback", createFeedback);

export default router;
