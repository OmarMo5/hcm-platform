'use strict';
/*
 * HTTPS for the local network. A self-signed certificate is created in DATA_DIR/certs and
 * renewed automatically when this computer's network addresses change.
 * Use your own certificate with HTTPS_CERT and HTTPS_KEY (paths to PEM files).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { DATA_DIR } = require('./db');

const DIR = path.join(DATA_DIR, 'certs');
const lanIPs = () => Object.values(os.networkInterfaces()).flat()
  .filter(i => i && i.family === 'IPv4' && !i.internal && !i.address.startsWith('169.254.')).map(i => i.address);

function generate() {
  const selfsigned = require('selfsigned');
  const ips = ['127.0.0.1', ...lanIPs()], host = os.hostname();
  const altNames = [{ type: 2, value: 'localhost' }, { type: 2, value: host }, ...ips.map(ip => ({ type: 7, ip }))];
  const pems = selfsigned.generate([{ name: 'commonName', value: 'HCM Compliance Platform' }, { name: 'organizationName', value: 'Al Salam Holding Group' }],
    { days: 825, keySize: 2048, algorithm: 'sha256', extensions: [
      { name: 'basicConstraints', cA: false }, { name: 'keyUsage', digitalSignature: true, keyEncipherment: true },
      { name: 'extKeyUsage', serverAuth: true }, { name: 'subjectAltName', altNames }] });
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(path.join(DIR, 'key.pem'), pems.private, { mode: 0o600 });
  fs.writeFileSync(path.join(DIR, 'cert.pem'), pems.cert);
  fs.writeFileSync(path.join(DIR, 'meta.json'), JSON.stringify({ ips, host, created: new Date().toISOString() }, null, 2));
  console.log('[https] created a certificate for: localhost, ' + host + ', ' + ips.join(', '));
}
function load() {
  if (process.env.HTTPS_CERT && process.env.HTTPS_KEY)
    return { cert: fs.readFileSync(process.env.HTTPS_CERT), key: fs.readFileSync(process.env.HTTPS_KEY), custom: true };
  let meta = null;
  try { meta = JSON.parse(fs.readFileSync(path.join(DIR, 'meta.json'), 'utf8')); } catch (_) {}
  const missing = !fs.existsSync(path.join(DIR, 'cert.pem')) || !meta || lanIPs().some(ip => !meta.ips.includes(ip));
  if (missing) generate();
  return { cert: fs.readFileSync(path.join(DIR, 'cert.pem')), key: fs.readFileSync(path.join(DIR, 'key.pem')) };
}
module.exports = { load, generate, lanIPs, DIR };
