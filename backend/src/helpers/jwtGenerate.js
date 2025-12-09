import jwt from "jsonwebtoken";

// Function to generate access token
export const generate_access_token = (user) => {
	try {
		const secret = process.env.TOKEN_KEY;
		const expiresIn = process.env.TOKEN_KEY_EXPIRY;

		return jwt.sign({ user }, secret, { expiresIn });
	} catch (error) {
		console.error("Error generating access token:", error);
		return null;
	}
};

// Cookie options
export const access_tokenOptions = {
	httpOnly: true,
	secure: process.env.NODE_ENV === "production",
	sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
	maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
};
