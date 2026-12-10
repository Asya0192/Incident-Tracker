const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'incident_tracker'
});

db.connect((err) => {
  if (err) {
    console.error('Ошибка подключения к БД:', err);
    return;
  }
  console.log('Подключение к MySQL успешно!');
});

db.query("INSERT IGNORE INTO users (id, name, email, password, role) VALUES (1, 'Администратор', 'admin@example.com', '123', 'admin')", (err) => {
  if (err) console.log("Пользователь уже есть или ошибка:", err.message);
});
app.get('/api/incidents', (req, res) => {
  const sql = 'SELECT * FROM incidents ORDER BY created_at DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Ошибка сервера' });
    }
    res.json(results);
  });
});

app.post('/api/incidents', (req, res) => {
  const { title, description, priority, user_id } = req.body;
  
  const finalUserId = user_id || 1; 
  
  const sql = 'INSERT INTO incidents (title, description, priority, status, user_id) VALUES (?, ?, ?, "new", ?)';
  
  db.query(sql, [title, description, priority, finalUserId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Ошибка при создании инцидента' });
    }
    res.json({ 
      id: result.insertId, 
      title, 
      description, 
      priority, 
      status: 'new', 
      created_at: new Date().toISOString() 
    });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});