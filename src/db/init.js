const db = require('./dbConnection');

console.log('DB initialization started.');

// TODO: use tables from sample_tables, but first make sure they are correct.
try {
    const createMaltsTable = `
    CREATE TABLE IF NOT EXISTS malts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    manufacturer TEXT,
    origin TEXT,
    type TEXT DEFAULT 'base',
    extract_dry_basis REAL NOT NULL,
    moisture REAL,
    color_lovibond REAL,
    notes TEXT
    )
    `;
    db.exec(createMaltsTable);

} catch (error) {
    console.error(error);
}
console.log('Malts table created.');

try {
    const createHopsTable = `
    CREATE TABLE IF NOT EXISTS hops (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    origin TEXT,
    alpha_acids REAL NOT NULL,
    form TEXT DEFAULT 'pellet',
    notes TEXT
    )
    `;
    db.exec(createHopsTable);

} catch (error) {
    console.error(error);
}
console.log('Hops table created.');

try {
    const createYeastsTable = `
    CREATE TABLE IF NOT EXISTS yeasts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    manufacturer TEXT,
    attenuation REAL NOT NULL,
    form TEXT DEFAULT 'dry',
    type TEXT,
    temperature_low REAL,
    temperature_high REAL,
    notes TEXT
    )
    `;
    db.exec(createYeastsTable);

} catch (error) {
    console.error(error);
}
console.log('Yeasts table created.');

db.close();
console.log('DB initialization completed.');
