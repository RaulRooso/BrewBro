// I GENERATED CHECK IF IT IS CORRECT!

require('dotenv').config();
const path = require('path');
const { initDatabase } = require('./db');
const startGUI = require('./gui/startBrowser');

async function main() {
    try {
        // Initialize the database
        await initDatabase();
        console.log('🍺 BrewBro database initialized.');

        // Start GUI in browser
        const port = process.env.PORT || 3000;
        startGUI(port);

        console.log('🚀 BrewBro is ready!');
    } catch (err) {
        console.error('❌ Error starting BrewBro:', err);
        process.exit(1);
    }
}

main();
