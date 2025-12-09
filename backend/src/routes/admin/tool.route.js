import {
	addTool,
	deleteTool,
	getTools,
	reorderTools,
	updateTool,
} from "../../controllers/admin/tool.controller.js";

import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/add-tool", authMiddleware, addTool);
router.get("/get-tools", getTools);
router.post("/delete-tool/:id", authMiddleware, deleteTool);
router.put("/update-tool/:id", authMiddleware, updateTool);
router.post("/reorder-tools", authMiddleware, reorderTools);

export default router;
