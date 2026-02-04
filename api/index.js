const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Simattine",
  database: "plateforme_artisans"
});

db.connect(err => {
  if (err) console.error(err);
  else console.log("✅ MySQL connecté");
});

app.get("/categories", (req, res) => {
  db.query("SELECT * FROM categorie", (err, results) => {
    if (err) res.status(500).json(err);
    else res.json(results);
  });
});

app.get("/artisans/categorie/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT artisan.*
    FROM artisan
    JOIN categorie ON artisan.categorie = categorie.nom
    WHERE categorie.id = ?
  `;

  db.query(sql, [id], (err, results) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(results);
    }
  });
});


app.get("/artisans", (req, res) => {
  const { categoryId } = req.query;

  let sql = "SELECT * FROM artisan";
  let params = [];

  if (categoryId) {
    sql += " WHERE categorie = ?";
    params.push(categoryId);
  }

  db.query(sql, params, (err, results) => {
    if (err) res.status(500).json(err);
    else res.json(results);
  });
});

app.get("/artisans/:id", (req, res) => {
  const sql = "SELECT * FROM artisan WHERE id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) res.status(500).json(err);
    else res.json(results[0]);
  });
});

app.get("/artisan/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "SELECT * FROM artisan WHERE id = ?",
    [id],
    (err, results) => {
      if (err) res.status(500).json(err);
      else res.json(results[0]);
    }
  );
});

app.post("/contact", (req, res) => {
  const { nom, email, message, artisan_id } = req.body;

  db.query(
    "INSERT INTO contact (nom, email, message, artisan_id) VALUES (?, ?, ?, ?)",
    [nom, email, message, artisan_id],
    (err) => {
      if (err) res.status(500).json(err);
      else res.json({ success: true });
    }
  );
});


app.get("/artisans/category/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM artisan WHERE categorie = (SELECT nom FROM categorie WHERE id = ?)",
    [id],
    (err, results) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json(results);
      }
    }
  );
});

app.post("/contact", (req, res) => {
  const { nom, email, message, artisan_id } = req.body;

  if (!nom || !email || !message || !artisan_id) {
    return res.status(400).json({ error: "Champs manquants" });
  }

  const sql = `
    INSERT INTO contact (nom, email, message, artisan_id)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [nom, email, message, artisan_id], (err) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Erreur serveur" });
    } else {
      res.json({ success: true });
    }
  });
});


app.listen(3002, () => {
  console.log("🚀 API sur http://localhost:3002");
});
