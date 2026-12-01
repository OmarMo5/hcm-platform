'use strict';
// Where the platform keeps its data. Kept apart from db.js so tools (like the backup script)
// can find the folders without opening the database the way the server does.
const path = require('path');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'platform.db');

module.exports = { DATA_DIR, UPLOAD_DIR, DB_FILE };
