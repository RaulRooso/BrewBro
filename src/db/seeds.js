// Import modules
const fs = require('fs');
const path = require('path');
const db = require('./dbConnection');

// Define categories / file mapping
const categories = {
    independent: [
        { table: 'hops', file: 'hops.json' },
        { table: 'malts', file: 'malts.json' },
        { table: 'yeasts', file: 'yeasts.json' }
    ],
    parent: [],
    relationships: []
}

// Helper functions

function loadJSON(jsonFileName) {
    const fullPath = path.join(__dirname, 'seeds', jsonFileName);
    if (!fs.existsSync(fullPath)) {
        console.error(`File does not exist @: ${fullPath}`);
        return null;
    }
    try {
        const raw = fs.readFileSync(fullPath, 'utf8');
        const data = JSON.parse(raw);
        console.log(`Loaded ${jsonFileName} (${data.length} rows)`);
        return data;
    }
    catch (err) {
        console.error('Error while reading content:', err);
    }
};


function purgeTable(db, tableName) {
    try {
        const deletedRows = db.prepare(`SELECT COUNT (*) as count FROM ${tableName}`).get();
        db.prepare(`DELETE FROM ${tableName}`).run();
        return deletedRows.count;
    }
    catch (err) {
        console.error('Error while purgeing table', err);
    }
};


// function buildInsertStatement(db, tableName, exampleObject) {
//     try {
//         const columnNames = Object.keys(exampleObject[0]).join(', ');
//         const keyCount = Object.keys(exampleObject[0]).length;
//         const placeholders = Array(keyCount).fill('?').join(', ');
//         const addRow = db.prepare(`INSERT INTO ${tableName} (${columnNames}) VALUES (${placeholders})`);
//         return addRow;
//     }
//     catch (err) {
//         console.error('Error while Error while building INSERT statement', err);
//     }
// };

function buildInsertStatement(db, tableName, rows) {
    try {
        const keys = Object.keys(rows[0]);
        const columnNames = keys.join(', ');
        const placeholders = keys.map(() => '?').join(', ');

        return db.prepare(
            `INSERT INTO ${tableName} (${columnNames}) VALUES (${placeholders})`
        );
    } catch (err) {
        console.error(`Error building INSERT for ${tableName}`, err);
    }
}



function insertRows(statement, rows) {
    let count = 0;
    try {
        for (const row of rows) {
            // const keys = Object.keys(row); //<- might be better to accept the keys from buildInsertStatement
            const rowValues = Object.values(row);
            statement.run(rowValues);
            count++;
        }
    }
    catch (err) {
        console.error('Error while loading JSON', err);
    }
    return count;
};


function seedTables() {
    try {
        for (const entry of categories.independent) {
            const tableName = entry.table;
            const jsonFile = entry.file;
            console.log(`Seeding ${tableName} from ${jsonFile}`);
            const rows = loadJSON(jsonFile);
            if (!rows || rows.length === 0) {
                console.warn(`Skipping ${tableName} - empty JSON file`);
                continue;
            }
            const deleted = purgeTable(db, tableName);
            const insertStatement = buildInsertStatement(db, tableName, rows);
            const inserted = insertRows(insertStatement, rows);
            console.log(`Purged ${tableName}, removed ${deleted} rows. \nInserted ${inserted} rows into ${tableName} table.`)
        }

    }
    catch (err) {
        console.error('Error while seeding tabele', err)
    }
};

// Run automatically ONLY when executed directly
if (require.main === module) {
    console.log("Running database seeder...");
    seedTables();
    db.close();
};

// Main seeding function
// Processing order:
// 1. independent (alphabetical)
// 2. parent (alphabetical)
// 3. relationships (alphabetical)

//Load JSON
//Purge table
//Build insert statement
//Insert rows
//log

// For each entry:
// Resolve file path
// Load JSON
// Purge table
// Prepare insert statement dynamically
// Insert all rows
// Log “Inserted X rows into Y table”

// Console startup + db connection (added later)
