import bcrypt from "bcryptjs";
import {
	access_tokenOptions,
	generate_access_token,
} from "../../helpers/jwtGenerate.js";
import Admin from "../../models/admin.js";
import { loginSchema } from "../../validations/authValidation.js";

// login controller
const loginUser = async (req, res) => {
	const { success, data, error } = loginSchema.safeParse(req.body);

	if (!success || error) {
		res
			.status(400)
			.json({ success: false, message: error.flatten().fieldErrors });
		return;
	}

	try {
		const admin = await Admin.findOne({ email: data.email });

		if (!admin) {
			res
				.status(401)
				.json({ success: false, message: "Invalid email or password" });
			return;
		}

		// Check password
		const isPasswordCorrect = await bcrypt.compare(
			data.password,
			admin.password
		);

		if (!isPasswordCorrect) {
			res.json({ success: false, message: "Invalid email or password" });
			return;
		}

		const user = {
			id: admin.id,
			email: admin.email,
			username: admin.username,
		};

		// create access token
		const access_token = generate_access_token(user);

		// Set cookie and return response
		res
			.status(200)
			.cookie("_access_token", access_token, access_tokenOptions)
			.json({
				success: true,
				user,
				message: "Login successful",
			});
	} catch (error) {
		res.status(500).json({ success: false, message: error.message });
	}
};

// logout
const logoutUser = (req, res) => {
	res
		.clearCookie("_access_token", {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
			path: "/",
		})
		.status(200)
		.json({ success: true, message: "User Logged Out" });
};

export { loginUser, logoutUser };
