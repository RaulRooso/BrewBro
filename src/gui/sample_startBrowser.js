// AI GENERATED CHECK IF IT IS CORRECT!
const express = require('express');
const path = require('path');
const open = require('open');

function startGUI(port = 3000) {
    const app = express();

    // Serve static files from views folder
    app.use(express.static(path.join(__dirname, '../views')));

    app.listen(port, () => {
        console.log(`🌐 BrewBro GUI running at http://localhost:${port}`);
        open(`http://localhost:${port}`);
    });
}

module.exports = startGUI;
