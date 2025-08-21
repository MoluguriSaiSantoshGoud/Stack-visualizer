const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// DB connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'stack_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('Database connected');
});

// Save value to stack
app.post('/push', (req, res) => {
    const value = req.body.value;
    db.query('INSERT INTO stack (value) VALUES (?)', [value], (err, result) => {
        if (err) throw err;
        res.send({ message: 'Value pushed!' });
    });
});

// Get stack
app.get('/stack', (req, res) => {
    db.query('SELECT * FROM stack ORDER BY id DESC', (err, results) => {
        if (err) throw err;
        res.send(results);
    });
});

// Pop value
app.delete('/pop', (req, res) => {
    db.query('DELETE FROM stack ORDER BY id DESC LIMIT 1', (err, result) => {
        if (err) throw err;
        res.send({ message: 'Value popped!' });
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));
