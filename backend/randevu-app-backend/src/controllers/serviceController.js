import knex from "../db/knex.js";

export const getServices = async (req, res) => {
    try {
        const services = await knex("services").select("*");
        res.json(services);
    } catch (err) {
        console.error("Servisler alınamadı:", err);
        res.status(500).json({ error: "Servisler alınamadı" });
    }
};
