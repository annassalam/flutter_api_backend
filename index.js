const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

// Konfigurasi koneksi PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // nanti Render akan otomatis isi
  ssl: { rejectUnauthorized: false }
});

// Endpoint dasar
app.get('/', (req, res) => {
  res.json({ message: 'API Render berjalan!' });
});

// Contoh endpoint CRUD
app.get('/users', async (req, res) => {
  const result = await pool.query('SELECT * FROM users');
  res.json(result.rows);
});

app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  await pool.query('INSERT INTO users (name, email) VALUES ($1, $2)', [name, email]);
  res.json({ message: 'User ditambahkan!' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server berjalan di port ${port}`));
