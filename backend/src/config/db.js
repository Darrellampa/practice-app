const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT), // 🔥 FIX: convert to number
});

db.connect((err) => {
  if (err) {
    console.log("❌ Can't connect to database:", err.message);
    return;
  }

  console.log("✅ Connected to database on port", process.env.DB_PORT);
});

module.exports = db;