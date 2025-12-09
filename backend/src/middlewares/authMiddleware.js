import jwt from "jsonwebtoken";
import Admin from "../models/admin.js";

const authMiddleware = async (req, res, next) => {
	const token = req.cookies._access_token;

	if (!token) {
		res
			.status(401)
			.json({ success: false, message: "Unauthenticated: No token provided" });
		return;
	}

	try {
		const decoded = jwt.verify(token, process.env.TOKEN_KEY, {
			algorithms: ["HS256"],
		});

		const admin = await Admin.findById(decoded.user?.id);
		if (!admin) {
			res
				.status(401)
				.json({ success: false, message: "Unauthenticated: Admin not found" });
			return;
		}

		req.user = {
			id: admin._id.toString(),
			email: admin.email,
			username: admin.username,
		};

		next();
	} catch (error) {
		res.status(401).json({
			success: false,
			message: "Unauthenticated: Token verification failed",
		});
	}
};

export default authMiddleware;
