const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// POST contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING *",
      [name, email, message]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error saving contact:", err);
    res.status(500).json({ error: "Failed to save message" });
  }
});

// GET all contacts (admin)
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM contacts ORDER BY submitted_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching contacts:", err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

module.exports = router;
