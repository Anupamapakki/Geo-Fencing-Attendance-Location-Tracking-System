// SQL queries
const pool = require('../db');

async function insertAttendance({ name, lat, lng, status, ai_flag }) {
  const sql = `INSERT INTO attendance (name, lat, lng, status, ai_flag) VALUES (?, ?, ?, ?, ?)`;
  const [result] = await pool.execute(sql, [name, lat, lng, status, ai_flag]);
  return result.insertId;
}

async function fetchLogs(limit = 200) {
  const [rows] = await pool.execute('SELECT * FROM attendance ORDER BY id DESC LIMIT ?', [limit]);
  return rows;
}

module.exports = { insertAttendance, fetchLogs };
