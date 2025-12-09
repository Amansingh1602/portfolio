import express from "express";
import {
	addProject,
	deleteProject,
	getProjects,
	updateProject,
} from "../../controllers/admin/project.controller.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/add-project", authMiddleware, addProject);
router.get("/get-projects", getProjects);
router.delete("/delete-project/:id", authMiddleware, deleteProject);
router.put("/update-project/:id", authMiddleware, updateProject);

export default router;
