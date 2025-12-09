import express from "express";
import { loginUser, logoutUser } from "../../controllers/auth/auth.controller.js";
import { loginLimiter } from "../../helpers/rateLimit.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/login", loginLimiter, loginUser);
router.post("/logout", logoutUser);
router.get(
	"/check-auth",
	authMiddleware,
	(req, res) => {
		const user = req.user;
		res
			.status(200)
			.json({ success: true, message: "Authenticated user", user });
		return;
	}
);

export default router;
