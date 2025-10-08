import jwt from "jsonwebtoken"

// 🔑 Secret Key (dotenv üzerinden gelecek)
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"

// Middleware: Token doğrulama
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1] // "Bearer TOKEN"


    if (!token) {
        return res.status(401).json({ message: "Token bulunamadı" })
    }

    // Token doğrulama
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Geçersiz token" })
        }

        req.user = user // token içindeki user bilgisini request'e ekle
        next()
    })
}

// Admin rol kontrolü
export const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Yetkiniz yok" });
    }
    next();
};

