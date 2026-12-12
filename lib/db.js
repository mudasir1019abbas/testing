import mysql from "mysql2/promise";
import { NEW_TABLES, seedDefaults } from "@/lib/schema";


const cache = (globalThis.__mysqlCache ??= { pool: null });

export function getPool() {
  try{
  if (!cache.pool) {
    cache.pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      // Hostinger/managed MySQL needs SSL. Set DB_SSL=false for a local MySQL.
      ssl:
        process.env.DB_SSL === "false"
          ? undefined
          : { minVersion: "TLSv1.2", rejectUnauthorized: true },
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
}catch(error){
  console.log(error.message);
}
  return cache.pool;
}

// Runs a parameterised query and returns the rows (or the INSERT result).
export async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params);
  return rows;
}

const CREATE_USERS = `
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(254) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  company VARCHAR(120) NULL,
  phone VARCHAR(32) NULL,
  status ENUM('pending','verified') NOT NULL DEFAULT 'pending',
  branch_id INT UNSIGNED NULL,
  email_verified_at DATETIME NULL,
  terms_accepted_at DATETIME NULL,
  terms_version VARCHAR(20) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`;

const CREATE_CONTACT_MESSAGES = `
CREATE TABLE IF NOT EXISTS \`contactMessages\` (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NULL,
  phone VARCHAR(32) NULL,
  subject VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  user_id INT UNSIGNED NULL,
  status ENUM('new', 'read', 'replied') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_contact_messages_user (user_id),
  KEY idx_contact_messages_status (status),
  CONSTRAINT fk_contact_messages_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`;

// Creates every table the first time the app talks to the database.
// The same SQL lives in sql/schema.sql for manual import (phpMyAdmin).
let schemaPromise = null;

async function createSchema() {
  const pool = getPool();
  await pool.query(CREATE_USERS);
  await pool.query(CREATE_CONTACT_MESSAGES);
  for (const sql of NEW_TABLES) await pool.query(sql);
  await seedDefaults(pool);
}

export function ensureSchema() {
  if (!schemaPromise) {
    schemaPromise = createSchema().catch((err) => {
      schemaPromise = null; // try again on the next request
      throw err;
    });
  }
  return schemaPromise;
}

// Same name the routes used with MongoDB, so call sites barely change:
// await connectDB() before touching the database.
export async function connectDB() {
  await ensureSchema();
}