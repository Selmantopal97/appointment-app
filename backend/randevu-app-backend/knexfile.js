
export default {
    development: {
        client: "mysql2",
        connection: {
            host: process.env.DB_HOST || "127.0.0.1",
            user: process.env.DB_USER || "root",
            password: process.env.DB_PASS || "selman",
            database: process.env.DB_NAME || "randevu_db",
        },
        migrations: {
            directory: "./migrations",
        },
    },
}