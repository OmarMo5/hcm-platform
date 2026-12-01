#!/usr/bin/env node
'use strict';
/*
 * Makes a backup without the web app — for a cron job, so backups happen every day even when the
 * host (cPanel / Passenger) has stopped the idle app. Safe to run while the platform is running:
 * the database is only read.
 *
 *   node scripts/backup.js              make a backup now
 *   node scripts/backup.js --if-needed  only if there is no backup from today yet (use this in cron)
 *   node scripts/backup.js --list       show the existing backups
 *
 * Exit code 1 means the backup failed (cron can email you the output).
 */
require('../src/env');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');
const { DB_FILE } = require('../src/paths');
const backup = require('../src/backup');

const arg = process.argv[2];
const mb = n => (n / 1048576).toFixed(2) + ' MB';

if (arg === '--list') {
  const all = backup.list();
  console.log('Backups in ' + backup.DIR + ' (keeping the last ' + backup.KEEP + '):');
  for (const b of all) console.log('  ' + b.name + '  ' + mb(b.size));
  if (!all.length) console.log('  (none yet)');
  process.exit(0);
}
if (!fs.existsSync(DB_FILE)) { console.error('No database at ' + DB_FILE + ' — check DATA_DIR.'); process.exit(1); }
if (arg === '--if-needed' && backup.hasToday()) process.exit(0); // already done today: stay quiet

const db = new DatabaseSync(DB_FILE, { readOnly: true });
try {
  db.exec('PRAGMA busy_timeout = 10000');
  const b = backup.run(db);
  console.log('Backup OK: ' + b.name + ' (' + mb(b.size) + ')');
} catch (e) {
  console.error('BACKUP FAILED: ' + e.message);
  process.exitCode = 1;
} finally { db.close(); }
