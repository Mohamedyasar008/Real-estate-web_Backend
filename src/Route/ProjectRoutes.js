import express from "express"
import { AddProject, DeleteProject, GetProject, GetProjectById, UpdateProject } from "../Controller/ProjectControllers.js"

const router = express.Router()

router.post("/", AddProject)
router.get("/", GetProject)
router.get("/:id", GetProjectById)
router.put("/:id", UpdateProject)
router.delete("/:id", DeleteProject)

export default router