import express from "express";
import db from "../db/knex.js";
import { register, login } from "../controllers/authController.js"

const router = express.Router();

router.post("/register", register)
router.post("/login", login)

export default router;