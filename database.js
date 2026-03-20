const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./students_pro.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        marks INTEGER,
        email TEXT,
        phone TEXT
    )`);

    //Admin user table
    db.run('CREATE TABLE IF NOT EXISTS user( id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXTUNIQUE, password TEXT)')
});
module.exports = db;
