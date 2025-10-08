import express from "express";
import db from "../db/knex.js";
import { addAppointment, showAppointments, getAppointments, deleteAppointment } from "../controllers/appointmentController.js";
import { authenticateToken, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();
router.use(authenticateToken)

router.post("/new-appointment", addAppointment);
router.get("/", showAppointments, isAdmin);
router.get("/", getAppointments);
router.delete("/:id", deleteAppointment);

export default router;
