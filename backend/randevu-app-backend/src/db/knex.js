import knex from "knex";
import knexfile from "../../knexfile.js"
import dotenv from "dotenv";

dotenv.config();

const db = knex(knexfile.development);

export default db;