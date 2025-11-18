// AI GENERATED CHECK IF IT IS CORRECT!
// This automatically runs your .sql files from sample_tables on startup
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.resolve(__dirname, '../../brewbro.db');
const SAMPLE_TABLES_DIR = path.resolve(__dirname, 'sample_tables');

let db;

/**
 * Initialize the SQLite database
 */
function initDatabase() {
    return new Promise((resolve, reject) => {
        db = new sqlite3.Database(DB_PATH, (err) => {
            if (err) return reject(err);
            console.log(`✅ SQLite database connected at ${DB_PATH}`);

            // Load all sample SQL files and execute them
            fs.readdir(SAMPLE_TABLES_DIR, (err, files) => {
                if (err) return reject(err);

                const sqlFiles = files.filter(f => f.endsWith('.sql'));
                db.serialize(() => {
                    sqlFiles.forEach(file => {
                        const sql = fs.readFileSync(path.join(SAMPLE_TABLES_DIR, file), 'utf-8');
                        db.exec(sql, (err) => {
                            if (err) console.error(`⚠️ Error executing ${file}:`, err.message);
                            else console.log(`📄 Executed ${file}`);
                        });
                    });
                    resolve(db);
                });
            });
        });
    });
}

/**
 * Get the active DB instance
 */
function getDB() {
    if (!db) throw new Error('Database not initialized. Call initDatabase() first.');
    return db;
}

module.exports = {
    initDatabase,
    getDB,
};
