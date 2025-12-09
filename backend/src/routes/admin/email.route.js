import express from "express";
import { sendEmail } from "../../controllers/admin/email.controller.js";
import { mailLimiter } from "../../helpers/rateLimit.js";

const router = express.Router();

router.post("/send-email", mailLimiter, sendEmail);

export default router;
