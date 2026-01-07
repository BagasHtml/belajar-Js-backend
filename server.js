const express = require("express");
const mysql = require("mysql");
const app = express();
const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded({ extended: true }));

app.set("views", "views");
app.set("view engine", "ejs");

const db = mysql.createConnection({
  host: "localhost",
  database: "table_pembeli",
  user: "root",
  password: "",
});

db.connect((err) => {
  if (err) throw err;
  console.log("database connected...");

  app.get("/", (req, res) => {
    const sql = "SELECT * FROM users";
    db.query(sql, (err, result) => {
      if (err) throw err;
      const users = JSON.parse(JSON.stringify(result));
      res.render("index", { users: users, title: "Daftar Pelanggan" });
    });
  });

  app.post("/tambah", (req, res) => {
    const insertSql = `INSERT INTO users (nama, email) VALUES ( '${req.body.nama}', 
        '${req.body.email}')`;
    db.query(insertSql, (err) => {
      if (err) throw err;
      res.redirect("/");
    });

    app.post("/hapus", (req, res) => {
      const deleteSql = `DELETE FROM users WHERE id=?`;
      db.query(deleteSql, (err) => {
        if (err) throw err;
        res.redirect("/");
      });
    });
  });
});

app.listen(8000, () => {
  console.log("server sudah jalan");
});
