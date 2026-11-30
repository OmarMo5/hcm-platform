'use strict';
/*
 * Loaded first by server.js and the scripts.
 *  1. Stops early with a clear message when Node.js is too old for the built-in SQLite.
 *  2. Reads .env from the project folder when the process was started without it
 *     (cPanel / Passenger, pm2, systemd, `node server.js`). Variables already set by the
 *     host always win, so host settings are never overridden by the file.
 */
const fs = require('fs');
const path = require('path');

const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 13)) {
  console.error(`\n  Node.js ${process.versions.node} is too old. This platform needs Node.js 22.13 or newer (built-in SQLite).`);
  console.error(`  نسخة Node.js ${process.versions.node} قديمة. المنصة تحتاج 22.13 أو أحدث.\n`);
  process.exit(1);
}

const file = path.join(__dirname, '..', '.env');
if (fs.existsSync(file)) {
  try {
    const vars = require('util').parseEnv(fs.readFileSync(file, 'utf8'));
    for (const [k, v] of Object.entries(vars)) if (process.env[k] === undefined) process.env[k] = v;
  } catch (e) { console.warn('Could not read .env: ' + e.message); }
}
