const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// GET all portfolio items
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM portfolio_items ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching portfolio:", err);
    res.status(500).json({ error: "Failed to fetch portfolio items" });
  }
});

// POST new portfolio item
router.post("/", async (req, res) => {
  try {
    const { title, description, image_url, tags } = req.body;
    const { rows } = await pool.query(
      "INSERT INTO portfolio_items (title, description, image_url, tags) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, description, image_url, tags]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error creating portfolio item:", err);
    res.status(500).json({ error: "Failed to create portfolio item" });
  }
});

// DELETE portfolio item
router.delete("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "DELETE FROM portfolio_items WHERE id = $1 RETURNING id",
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Portfolio item not found" });
    }
    res.json({ message: "Portfolio item deleted" });
  } catch (err) {
    console.error("Error deleting portfolio item:", err);
    res.status(500).json({ error: "Failed to delete portfolio item" });
  }
});

module.exports = router;
