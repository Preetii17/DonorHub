// ==========================================
// DonorHub - server.js
// Backend using Node.js + Express + MySQL
// ==========================================

// Import required packages
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

// Create Express app
const app = express();

// ===========================
// Middleware
// ===========================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve HTML, CSS and JS files
app.use(express.static(__dirname));

// ===========================
// MySQL Connection
// ===========================
const db = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "pree18293@",

    database: "donorhub"

});

// Connect to MySQL
db.connect((err) => {

    if (err) {

        console.log("❌ MySQL Connection Failed");
        console.log(err);

        return;
    }

    console.log("✅ Connected to MySQL Database");

});

// ===========================
// Home Route
// ===========================
app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});

// SIGNUP PAGE
app.get("/signup.html", (req, res) => {
    res.sendFile(path.join(__dirname, "signup.html"));
});

// SEARCH PAGE
app.get("/search.html", (req, res) => {
    res.sendFile(path.join(__dirname, "search.html"));
});

// ===========================
// SIGNUP API
// ===========================

app.post("/signup", (req, res) => {

    const {

        name,
        username,
        dob,
        bloodGroup,
        phone,
        city,
        password

    } = req.body;

    // Check if username already exists
    const checkUser = "SELECT * FROM donors WHERE username = ?";

    db.query(checkUser, [username], (err, result) => {

        if (err) {

            return res.json({

                success: false,
                message: "Database Error"

            });

        }

        if (result.length > 0) {

            return res.json({

                success: false,
                message: "Username already exists"

            });

        }

        // Insert new donor
        const sql = `
            INSERT INTO donors
            (name, username, dob, blood_group, phone, city, password)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(

            sql,

            [
                name,
                username,
                dob,
                bloodGroup,
                phone,
                city,
                password
            ],

            (err) => {

                if (err) {

                    console.log(err);

                    return res.json({

                        success: false,
                        message: "Registration Failed"

                    });

                }

                res.json({

                    success: true,
                    message: "Registration Successful"

                });

            }

        );

    });

});


// ===========================
// LOGIN API
// ===========================

app.post("/login", (req, res) => {

    const {

        username,
        password

    } = req.body;

    const sql =

        "SELECT * FROM donors WHERE username = ? AND password = ?";

    db.query(

        sql,

        [username, password],

        (err, result) => {

            if (err) {

                return res.json({

                    success: false,
                    message: "Database Error"

                });

            }

            if (result.length > 0) {

                res.json({

                    success: true,
                    message: "Login Successful"

                });

            }

            else {

                res.json({

                    success: false,
                    message: "Invalid Username or Password"

                });

            }

        }

    );

});


// ===========================
// SEARCH DONOR API
// ===========================

app.get("/search", (req, res) => {

    const bloodGroup = req.query.bloodGroup;
    const city = req.query.city;

    const sql = `
        SELECT
            name,
            blood_group,
            phone,
            city
        FROM donors
        WHERE blood_group = ? AND city = ?
    `;

    db.query(sql, [bloodGroup, city], (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json([]);

        }

        res.json(result);

    });

});


// ===========================
// START SERVER
// ===========================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server running on http://localhost:${PORT}`);

});