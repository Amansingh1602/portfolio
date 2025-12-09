import express from "express";
import {
	handleImageDelete,
	handleImageUpload,
} from "../../controllers/admin/image.controller.js";
import { upload } from "../../helpers/cloudinary.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post(
	"/upload-image",
	authMiddleware,
	upload.single("image"),
	handleImageUpload
);

router.post("/delete-image", authMiddleware, handleImageDelete);

export default router;
