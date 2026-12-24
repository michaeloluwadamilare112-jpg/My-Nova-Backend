
/* =====================================
   NOVA AI — BACKEND SERVER
===================================== */
const NOVA_PERSONALITY = require("./nova-personality");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;

/* =====================================
   SECURITY AND MIDDLEWARE
===================================== */

const allowedOrigins = [
  "https://blacgragon.netlify.app",
  "https://my-nova-ai-x15u.netlify.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
];
app.use(cors({
  origin: function (origin, callback) {

    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error("Origin not allowed by NOVA AI")
    );

  }
}));

app.use(express.json({
  limit: "1mb"
}));

/* =====================================
   HOME ROUTE
===================================== */

app.get("/", (req, res) => {

  res.json({
    name: "NOVA AI",
    message: "Welcome to NOVA AI backend.",
    status: "online",
    version: "1.0.0"
  });

});

/* =====================================
   HEALTH CHECK
===================================== */

app.get("/health", (req, res) => {

  res.status(200).json({
    status: "healthy",
    server: "NOVA AI",
    timestamp: new Date().toISOString()
  });

});

/* =====================================
   NOVA IDENTITY
===================================== */

app.get("/api/about", (req, res) => {

  res.status(200).json({
    name: "NOVA AI",
    creator: "Michael Olarinre",
    nickname: "Black Dragon",
    version: "1.0.0",
    status: "online",
    description: "An AI assistant created by Michael Olarinre, popularly known as Black Dragon."
  });

});
/* =====================================
   CHAT API
===================================== */


app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid message."
      });
    }

    if (message.length > 12000) {
      return res.status(413).json({
        success: false,
        error: "Message is too long."
      });
    }

    if (
      !Array.isArray(history) ||
      history.length > 20
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid conversation history."
      });
    }

    const validHistory = history.filter(item =>
      item &&
      ["user", "assistant"].includes(item.role) &&
      typeof item.content === "string" &&
      item.content.length <= 12000
    );

    const safeHistory = validHistory
      .slice(-20)
      .map(item => ({
        role: item.role,
        content: item.content
      }));

    // AI connection will be added
    // in the next development stage.

    return res.status(503).json({
      success: false,
      code: "AI_NOT_CONFIGURED",
      error: "NOVA AI is not connected to an AI model yet."
    });

  } catch (error) {
    console.error("Chat error:", error.message);

    return res.status(500).json({
      success: false,
      error: "An internal server error occurred."
    });
  }
});


/* =====================================
   START SERVER
===================================== */

app.listen(PORT, "0.0.0.0", () => {

  console.log("--------------------------------");
  console.log("       NOVA AI BACKEND");
  console.log("--------------------------------");
  console.log("Server running on port:", PORT);
  console.log("Status: ONLINE");
  console.log("--------------------------------");

});
