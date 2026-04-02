const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

const adapter = new FileSync('db.json');
const db = low(adapter);

// Set some defaults if the database is empty
db.defaults({ estimates: [] }).write();

module.exports = db;
