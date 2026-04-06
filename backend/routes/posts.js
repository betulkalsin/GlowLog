const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// GET all posts
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, title, category, summary, image_url, created_at FROM posts ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// GET single post
router.get("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM posts WHERE id = $1", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching post:", err);
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

// POST create new post
router.post("/", async (req, res) => {
  try {
    const { title, category, summary, content, image_url } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }
    const { rows } = await pool.query(
      "INSERT INTO posts (title, category, summary, content, image_url) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [title, category, summary, content, image_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error creating post:", err);
    res.status(500).json({ error: "Failed to create post" });
  }
});

// PUT update post
router.put("/:id", async (req, res) => {
  try {
    const { title, category, summary, content, image_url } = req.body;
    const { rows } = await pool.query(
      "UPDATE posts SET title=$1, category=$2, summary=$3, content=$4, image_url=$5 WHERE id=$6 RETURNING *",
      [title, category, summary, content, image_url, req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("Error updating post:", err);
    res.status(500).json({ error: "Failed to update post" });
  }
});

// DELETE post
router.delete("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING id",
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json({ message: "Post deleted" });
  } catch (err) {
    console.error("Error deleting post:", err);
    res.status(500).json({ error: "Failed to delete post" });
  }
});

module.exports = router;
