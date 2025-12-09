import { ImageDeleteUtil, ImageUploadUtil } from "../../helpers/cloudinary.js";

// upload image to cloudinary
const handleImageUpload = async (req, res) => {
	try {
		if (!req.file) {
			res.status(400).json({ success: false, message: "No file uploaded" });
			return;
		}
		const b64 = Buffer.from(req.file.buffer).toString("base64");

		const url = "data:" + req.file.mimetype + ";base64," + b64;

		const result = await ImageUploadUtil(url);

		res.status(200).json({ success: true, result });
	} catch (error) {
		res.status(500).json({ success: false, message: error.message });
	}
};

// delete image from cloudinary
const handleImageDelete = async (req, res) => {
	const { id } = req.body ?? {};
	try {
		const { result } = await ImageDeleteUtil(id);
		res.status(200).json({ success: true, result });
	} catch (error) {
		res.status(500).json({ success: false, message: error.message });
	}
};

export { handleImageDelete, handleImageUpload };
