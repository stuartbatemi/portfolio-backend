// index.js — Your Portfolio Backend API
// Deployed on Render, called by your React frontend

const express = require("express");
const cors    = require("cors");

const app  = express();
const PORT = process.env.PORT || 3001;
// ↑ process.env.PORT is set automatically by Render
//   3001 is the fallback when running locally

// CORS — allows your Vercel frontend to call this API
// Without this, the browser blocks cross-origin requests
app.use(cors({
  origin: [
    "http://localhost:5173",           // local dev
    "https://portfolio-assignment-lemon.vercel.app/?_vercel_share=tCYzYaDTfhJW29X7qJwxCzxlNaewOug2#projects",    // ← replace with your Vercel URL
  ]
}));

app.use(express.json()); // lets the server read JSON request bodies

// ============================================================
// ROUTES — each route is one API endpoint
// ============================================================

// GET /  — health check (proves the server is running)
app.get("/", (req, res) => {
  res.json({
    name: "Batemi Stuart's backend API",
    status:  "online",
    message: "Portfolio API is running",
    version: "1.0.0",
  });
});

// GET /profile — returns your personal info
app.get("/profile", (req, res) => {
  res.json({
    name:     "BATEMI STUART HEDDI",
    title:    "EASTC/BDTS/24/01102",
    subtitle: "Data Science Student",
    bio:      "A data science student and experienced system analyst passionate about leveraging advanced analytics to solve real-world problems. I believe the future of global progress lies in creating intelligent, sustainable systems that drive efficiency, financial inclusion, and smarter infrastructure for everyone.",
    email:    "heddibatemi@yahoo.com",
    github:   "https://github.com/stuartbatemi",
    linkedin: "https://www.linkedin.com/in/stuartbatemi55",
    location: "Dar es Salaam, Tanzania",
  });
});

// GET /skills — returns your skills list
app.get("/skills", (req, res) => {
  res.json([
    { name: "HTML & CSS",   level: 4, category: "Frontend" },
    { name: "JavaScript",   level: 3, category: "Frontend" },
    { name: "React",        level: 3, category: "Frontend" },
    { name: "Node.js",      level: 2, category: "Backend"  },
    { name: "Express.js",   level: 2, category: "Backend"  },
    { name: "REST APIs",    level: 3, category: "Backend"  },
    { name: "Git & GitHub", level: 3, category: "Tools"    },
    { name: "TypeScript",   level: 2, category: "Tools"    },
    { name: "Vercel",       level: 2, category: "Cloud"    },
    { name: "Render",       level: 2, category: "Cloud"    },
  ]);
});

// GET /projects — returns your projects
app.get("/projects", (req, res) => {
  res.json([
    {
      title:       "Credit Card Fraud Detection",
      description: "Machine learning pipeline to detect fraudulent transactions in a highly unbalanced dataset. Prioritizes catching fraud over raw accuracy.",
      tech:        ["Python", "Jupyter Notebook"],
      link:        "https://github.com/stuartbatemi",
      featured:    true,
    },
    {
      title:       "Portfolio REST API",
      description: "This API — Node.js/Express backend serving portfolio data as JSON, deployed on Render.",
      tech:        ["Node.js", "Express", "REST API", "Render"],
      link:        "https://github.com/stuartbatemi",
      featured:    false,
    },
  ]);
});

// GET /qualifications — returns your education
app.get("/qualifications", (req, res) => {
  res.json([
    {
      degree:      "BSc in Data Science",
      school:      "Eastern Africa Statistical Training Centre",
      year:        "2023 – Present",
      description: "Studying cloud infrastructure, web development, and software engineering.",
    },
    {
      degree:      "Certificate: Web Development Basics",
      school:      "Online / Self-study",
      year:        "2023",
      description: "Completed courses covering HTML, CSS, JavaScript, and responsive design.",
    },
  ]);
});

// GET /contact — contact form endpoint
// POST /contact — receives a message (for future contact form)
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  // For now just log it and confirm received
  // Later you can connect this to email (nodemailer) or a database
  console.log("New contact message:", { name, email, message });

  res.json({
    success: true,
    message: `Thanks ${name}, I'll get back to you soon!`,
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Portfolio API running on port ${PORT}`);
});