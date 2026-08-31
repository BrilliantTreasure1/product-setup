import { pool } from "../config/db"

async function migrate() {
  try {

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phonenumber TEXT NOT NULL,
        password TEXT NOT NULL
      );
    `);
    console.log("✅ Users table created");

    await pool.end();

  } catch (error) {
    console.error("Migration failed:", error);
  }
}

migrate();