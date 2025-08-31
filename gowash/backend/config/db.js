const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root", // your MySQL user
  password: "", // your MySQL password
  database: "gowash"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL connected...");
});

module.exports = db;
