const db = require('./dbConnection');

const timeStamp = db.prepare('SELECT CURRENT_TIMESTAMP').get();

console.log(timeStamp);
