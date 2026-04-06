const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { initDB } = require("./db");
const postsRouter = require("./routes/posts");
const contactRouter = require("./routes/contact");
const portfolioRouter = require("./routes/portfolio");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend static files
const frontendPath = path.join(__dirname, "frontend");
app.use(express.static(frontendPath));

// API routes
app.use("/api/posts", postsRouter);
app.use("/api/contact", contactRouter);
app.use("/api/portfolio", portfolioRouter);

// SPA fallback — serve index.html for non-API, non-file routes
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

async function start() {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`GlowLog server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
