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

db.query(`
  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    price INT
  )
`, (err) => {
  if (err) throw err;
  console.log("✅ Table ready");
});

// const product = { name: "Laptop", price: 50000 };
// db.query("INSERT INTO products SET ?", product, (err, result) => {
//   if (err) throw err;
//   console.log("Inserted:", result.insertId);
// });

// db.query("SELECT * FROM products", (err, rows) => {
//   if (err) throw err;
//   console.log("Products:", rows);
// });

db.query(
  "UPDATE products SET price = ? WHERE id = ?",
  [60000, 1], // new price, id
  (err, result) => {
    if (err) throw err;
    console.log("Updated:", result.affectedRows);
  }
);

db.query("DELETE FROM products WHERE id = ?", [1], (err, result) => {
  if (err) throw err;
  console.log("Deleted:", result.affectedRows);
});