const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123", // replace with your actual password
  database: "workshop_db"
})

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err)
  } else {
    console.log("Connected to MySQL")
  }
})

app.post("/api/enquiry", (req, res) => {
  const { name, email, phone } = req.body

  // Empty check
  if (!name || !email || !phone) {
    return res.status(400).json({
      message: "All fields are required"
    })
  }

  // Phone validation
  if (phone.length !== 10) {
    return res.status(400).json({
      message: "Phone number must be exactly 10 digits"
    })
  }

  // Email validation
  if (!email.includes("@")) {
    return res.status(400).json({
      message: "Invalid email"
    })
  }

  const sql =
    "INSERT INTO registrations (name, email, phone) VALUES (?, ?, ?)"

  db.query(sql, [name, email, phone], (err, result) => {
    if (err) {
      console.log(err)
      return res.status(500).json({
        message: "Database error"
      })
    }

    res.status(200).json({
      message: "Registration saved successfully"
    })
  })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})