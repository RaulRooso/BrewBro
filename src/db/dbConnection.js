require('dotenv').config();
const path = require('node:path');
const Database = require('better-sqlite3');

const dbRelativePath = process.env.DATABASE_PATH;
const dbResolvedPath = path.resolve(__dirname, dbRelativePath);
const db = new Database(dbResolvedPath);

module.exports = db;