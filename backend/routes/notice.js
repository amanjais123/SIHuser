import express from "express";
import { createNotice, getNoticesByLocality } from "../controller/notice.js";

const router = express.Router();

router.post("/", createNotice); 
router.get("/:locality", getNoticesByLocality); 

export default router;
