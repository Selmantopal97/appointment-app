import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import knex from "../db/knex.js"

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"

export const register = async (req, res) => {
    try {
        const { firstName, lastName, email, password, birth_date } = req.body;

        if (!firstName || !lastName || !email || !password || !birth_date) {
            return res.status(400).json({ error: "Tüm alanlar zorunludur" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [id] = await knex('users').insert({
            firstName,
            lastName,
            email,
            password: hashedPassword, // hashlemeyi unutma!
            birth_date
        });

        res.status(201).json({ message: "Kullanıcı oluşturuldu", id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "Email ve şifre zorunlu" })
        }

        const user = await knex("users").where({ email }).first()
        if (!user) {
            return res.status(400).json({ message: "Kullanıcı bulunamadı" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Şifre hatalı" })
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.firstName,
                lastName: user.lastName,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Giriş başarılı",
            token,
            user: { id: user.id, email: user.email },
        })
    } catch (err) {
        res.status(500).json({ message: "Sunucu hatası", error: err.message })
    }
}
