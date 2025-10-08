// src/controllers/profileController.js
import knex from "../db/knex.js";
import { register } from "../controllers/authController.js";

export const getProfile = async (req, res) => {
    try {
        const userId = req.user.id; // authenticateToken middleware ile req.user geldiğini varsayıyoruz
        const profile = await knex("users").where({ id: userId }).first();

        if (!profile) return res.status(404).json({ error: "Kullanıcı bulunamadı" });

        res.json(profile);
    } catch (err) {
        console.error("Profile fetch error:", err);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

import bcrypt from "bcrypt";

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { firstName, lastName, email, phone, address, birth_date, bio, newPassword } = req.body;

        // Kullanıcı var mı kontrol et
        const user = await knex("users").where({ id: userId }).first();
        if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı" });

        // Güncelleme verilerini hazırla
        const updateData = {
            firstName,
            lastName,
            email,
            phone,
            address,
            bio,
            birth_date: birth_date ? birth_date.split("T")[0] : null,
        };

        // Şifre güncelleme talebi varsa
        if (newPassword && newPassword.trim() !== "") {
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            updateData.password = hashedPassword;
        }

        // DB güncelle
        await knex("users").where({ id: userId }).update(updateData);

        res.json({ message: "Profil başarıyla güncellendi" });
    } catch (err) {
        console.error("Profile update error:", err);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

