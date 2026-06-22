const mysql = require("mysql2/promise");

const dbConfig = {
  host: process.env.MYSQL_HOST || "localhost",
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "Zk94387282@"
};

const databaseName = process.env.MYSQL_DATABASE || "05.07";
const databaseIdentifier = mysql.escapeId(databaseName, true);

const pool = mysql.createPool({
  ...dbConfig,
  database: databaseName,
  waitForConnections: true,
  connectionLimit: 10
});

async function initializeDatabase() {
  const connection = await mysql.createConnection(dbConfig);

  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${databaseIdentifier}`);
  } finally {
    await connection.end();
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      passwordHash VARCHAR(255) NOT NULL,
      name VARCHAR(255) DEFAULT '',
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

async function create({ email, passwordHash, name }) {
  const normalizedEmail = email.toLowerCase().trim();
  const [result] = await pool.execute(
    "INSERT INTO users (email, passwordHash, name) VALUES (?, ?, ?)",
    [normalizedEmail, passwordHash, name || ""]
  );

  return findById(result.insertId);
}

async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT id, email, passwordHash, name, createdAt, updatedAt FROM users WHERE id = ?",
    [id]
  );

  return rows[0] || null;
}

async function findByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, email, passwordHash, name, createdAt, updatedAt FROM users WHERE email = ?",
    [email.toLowerCase().trim()]
  );

  return rows[0] || null;
}

module.exports = {
  create,
  findByEmail,
  initializeDatabase
};
