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

app.post('/api/register', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'Все поля обязательны' });
  }
  const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, password, role], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
      }
      console.error(err);
      return res.status(500).json({ error: 'Ошибка при регистрации' });
    }
    res.json({ id: result.insertId, name, email, role });
  });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Ошибка сервера' });
    }
    if (results.length === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }
    const user = results[0];
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });
});

app.put('/api/incidents/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['new', 'in_progress', 'closed'].includes(status)) {
    return res.status(400).json({ error: 'Недопустимый статус' });
  }

  const sql = 'UPDATE incidents SET status = ? WHERE id = ?';
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Ошибка при обновлении статуса' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Инцидент не найден' });
    }
    res.json({ message: 'Статус обновлен', id, status });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});