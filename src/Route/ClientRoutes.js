import express from "express";
import { AddClient, DeleteClient, GetClient, GetClientById, UpdateClient } from "../Controller/ClientCotrollers.js";

const router = express.Router()


router.post("/", AddClient)
router.get("/", GetClient)
router.get("/:id", GetClientById)
router.put("/:id", UpdateClient)
router.delete("/:id", DeleteClient)

export default router