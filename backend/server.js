const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Database = require("better-sqlite3");

const app = express();
const PORT = 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        error: "Too many requests. Please try again later."
    }
});

app.use(limiter);

// SQLite database
const db = new Database("internship.db");

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS internships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        internship_id INTEGER NOT NULL
    );
`);

// Add sample internships
const count = db
    .prepare("SELECT COUNT(*) AS count FROM internships")
    .get();

if (count.count === 0) {
    const insert = db.prepare(
        "INSERT INTO internships (title, company) VALUES (?, ?)"
    );

    insert.run("Web Development Intern", "Tech Solutions");
    insert.run("Java Developer Intern", "Code Works");
    insert.run("Python Intern", "Future Labs");
}

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        message: "API is working"
    });
});

// Get internships
app.get("/api/internships", (req, res) => {
    const internships = db
        .prepare("SELECT * FROM internships")
        .all();

    res.json(internships);
});

// Submit application
app.post("/api/applications", (req, res) => {
    const { name, email, phone, internship_id } = req.body;

    // Server-side validation
    if (!name || !email || !phone || !internship_id) {
        return res.status(400).json({
            error: "All fields are required."
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            error: "Please enter a valid email."
        });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        return res.status(400).json({
            error: "Phone number must contain 10 digits."
        });
    }

    // Check internship exists
    const internship = db
        .prepare("SELECT * FROM internships WHERE id = ?")
        .get(internship_id);

    if (!internship) {
        return res.status(400).json({
            error: "Internship not found."
        });
    }

    // Parameterized query
    const insert = db.prepare(`
        INSERT INTO applications
        (name, email, phone, internship_id)
        VALUES (?, ?, ?, ?)
    `);

    insert.run(name, email, phone, internship_id);

    res.status(201).json({
        message: "Application submitted successfully!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});