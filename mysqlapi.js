const mysql = require("mysql2");
// create connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "",       // your MySQL password
  database: "e_comm"  // your database name
});

// connect
db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    return;
  }
  console.log("✅ MySQL Connected!");
});


const express = require("express");
const app = express();
app.use(express.json());

// CREATE
app.post("/products", (req, res) => {
  db.query("INSERT INTO products SET ?", req.body, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

// READ
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

// UPDATE
app.put("/products/:id", (req, res) => {
  db.query(
    "UPDATE products SET ? WHERE id = ?",
    [req.body, req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
});

// DELETE
app.delete("/products/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.listen(7000, () => console.log("✅ API running at http://localhost:7000"));