const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log(" Connected to MySQL Database");
  }
});
app.get("/nurses", (req, res) => {
  const sql = "SELECT * FROM nurses";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching nurses:", err);
      return res.status(500).json({ message: "Database fetch error" });
    }
    res.json(result);
  });
});

app.post("/nurses", (req, res) => {
  const { name, license_number, dob, age } = req.body;

  if (!name || !license_number || !dob || !age) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const sql =
    "INSERT INTO nurses (name, license_number, dob, age) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, license_number, dob, age], (err, result) => {
    if (err) {
      console.error("Error inserting nurse:", err);
      return res.status(500).json({ message: "Database insert error" });
    }
    res.status(201).json({ message: "Nurse added successfully" });
  });
});

app.delete("/nurses/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM nurses WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting nurse:", err);
      return res.status(500).json({ message: "Database delete error" });
    }
    res.json({ message: "Nurse deleted successfully" });
  });
});
//  Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
