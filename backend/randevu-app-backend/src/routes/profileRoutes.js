// src/routes/profileRoutes.js
import express from "express";
import { getProfile, updateProfile } from "../controllers/profileController.js";
import { authenticateToken } from "../middlewares/authMiddleware.js"; // token kontrolü varsa

const router = express.Router();

router.get("/", authenticateToken, getProfile);
router.put("/", authenticateToken, updateProfile);

export default router;
