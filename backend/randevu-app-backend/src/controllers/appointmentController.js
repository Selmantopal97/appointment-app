import express from "express";
import knex from "../db/knex.js"
import { authenticateToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Yeni randevu ekleme
export const addAppointment = async (req, res) => {
    try {
        const { doctor_name, service, appointment_date, notes } = req.body;

        const { id: customer_id, username: customer_name } = req.user;

        if (!customer_id || !doctor_name || !customer_name || !service || !appointment_date) {
            return res.status(400).json({ error: "Zorunlu alanlar eksik" });
        }

        const [id] = await knex("appointments").insert({
            customer_id,
            customer_name,
            doctor_name,
            service,
            appointment_date,
            notes
        });

        res.status(201).json({ message: "Randevu oluşturuldu", id });
    } catch (error) {
        console.error("Randevu ekleme hatası:", error);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

// ✅ Tüm randevuları listele
export const showAppointments = async (req, res) => {
    try {
        // Başlangıç query'si
        let query = knex("appointments").select("*");

        if (req.user.role !== "admin") {
            // Normal kullanıcıysa sadece kendi randevularını görsün
            query = query.where("customer_id", req.user.id);
        }

        // Query'yi çalıştır
        const appointments = await query;

        res.json(appointments);
    } catch (error) {
        console.error("Randevu listeleme hatası:", error);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};


// appointmentController.js
export const getAppointments = async (req, res) => {
    try {
        const userId = req.user.id;

        // Eğer müşteri id ile kayıtlıysa
        const appointments = await knex("appointments")
            .where({ customer_id: userId }) // user_id değil!
            .orderBy("appointment_date", "desc");

        res.json(appointments);
    } catch (error) {
        console.error("Randevular getirilirken hata:", error);
        res.status(500).json({ error: "Randevular getirilemedi" });
    }
};


// ✅ Randevu sil
export const deleteAppointment = async (req, res) => {
    try {
        const deleted = await knex("appointments")
            .where({ id: req.params.id, customer_id: req.user.id })
            .del();

        if (!deleted) {
            return res.status(404).json({ error: "Randevu bulunamadı" });
        }

        res.json({ message: "Randevu silindi" });
    } catch (error) {
        console.error("Randevu silme hatası:", error);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

export default router;
