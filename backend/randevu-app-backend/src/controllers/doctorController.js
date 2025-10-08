// controllers/doctorController.js
import knex from "../db/knex.js"

export const getDoctors = async (req, res) => {
    try {
        const doctors = await knex("doctors").select("*")
        res.json(doctors)
    } catch (err) {
        console.error("Doktor listesi alınamadı:", err)
        res.status(500).json({ error: "Doktor listesi alınamadı" })
    }
}

