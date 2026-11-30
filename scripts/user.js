#!/usr/bin/env node
'use strict';
/*
 * Account management from the command line.
 *   npm run user -- list
 *   npm run user -- create  --email a@b.com --name "الاسم" --password "secret123" [--owner]
 *   npm run user -- reset   --email a@b.com --password "newpass123"
 *   npm run user -- owner   --email a@b.com          (make platform owner)
 *   npm run user -- disable --email a@b.com | enable --email a@b.com
 */
require('../src/env');
const { db } = require('../src/db');
const auth = require('../src/auth');

const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) {
  if (!rest[i].startsWith('--')) continue;
  const key = rest[i].slice(2);
  args[key] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
}
const die = m => { console.error(m); process.exit(1); };
const need = (...keys) => { for (const k of keys) if (!args[k] || args[k] === true) die(`--${k} is required`); };
const find = () => auth.userByEmail(args.email) || die('No account with that email');

switch (cmd) {
  case 'list':
    console.table(db.prepare('SELECT email, name, role, disabled, created_at FROM users ORDER BY created_at').all());
    break;
  case 'create': {
    need('email', 'name', 'password');
    const err = auth.validatePassword(args.password); if (err) die(err);
    if (auth.userByEmail(args.email)) die('Email already exists');
    const u = auth.createUser({ email: args.email, name: args.name, password: args.password, role: args.owner ? 'owner' : 'user' });
    console.log('Created', u.email, u.role);
    break;
  }
  case 'reset': {
    need('email', 'password');
    const err = auth.validatePassword(args.password); if (err) die(err);
    const u = find();
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(auth.hashPassword(args.password), u.id);
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(u.id);
    console.log('Password reset for', u.email);
    break;
  }
  case 'owner': need('email'); db.prepare("UPDATE users SET role = 'owner' WHERE id = ?").run(find().id); console.log('Now owner'); break;
  case 'disable': {
    need('email'); const u = find();
    db.prepare('UPDATE users SET disabled = 1 WHERE id = ?').run(u.id);
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(u.id);
    console.log('Disabled', u.email); break;
  }
  case 'enable': need('email'); db.prepare('UPDATE users SET disabled = 0 WHERE id = ?').run(find().id); console.log('Enabled'); break;
  default:
    console.log('Commands: list | create | reset | owner | disable | enable  (see header of scripts/user.js)');
}
