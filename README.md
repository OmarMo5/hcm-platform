# HCM Compliance Platform

A self-hosted web platform for tracking **Saudi labour-market compliance** across the companies of a holding group. Each month, every company submits one compliance file (Qiwa, Mudad / WPS, GOSI, Muqeem and Nitaqat figures). The file is reviewed and approved in two stages, and the group gets approved dashboards, forecasts, alerts and audit-ready evidence packs.

> Arabic documentation: [README.ar.md](README.ar.md)

---

## Table of contents

- [Overview](#overview)
- [Key features](#key-features)
- [Roles and permissions](#roles-and-permissions)
- [Approval workflow](#approval-workflow)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Data, backups and restore](#data-backups-and-restore)
- [Security](#security)
- [Command-line tools](#command-line-tools)
- [Branding and logos](#branding-and-logos)
- [Testing](#testing)
- [Project structure](#project-structure)
- [API overview](#api-overview)
- [Troubleshooting](#troubleshooting)

---

## Overview

| | |
|---|---|
| **Problem** | Group HR has to track Saudization rates, wage-protection compliance, insurance and document expiries across many companies, and the data usually lives in scattered spreadsheets. |
| **Solution** | One monthly file per company, entered by HR, endorsed by the company manager and approved by the group Head of Human Capital. Only approved figures reach the dashboards. |
| **Who uses it** | Company HR representatives, company managers, the group Head of Human Capital, platform admins and group leadership (read-only). |
| **How it runs** | One Node.js process with an embedded SQLite database. There is no separate database server and no build step. |

## Key features

**Monthly compliance files**
- One file per company per month, with auto-save, "start from last month's figures", an Excel template, notes per section and attachments (PDF, images, CSV) shown next to the figures.
- Imports Qiwa and Mudad Excel reports as they are. You map the columns once, and the platform remembers the mapping for that company.

**Review and approval**
- Two-stage approval with a full audit log (see [Approval workflow](#approval-workflow)).
- An approvals inbox sorted by age, a "next file" button after each decision, and a comparison with the previously approved version.
- Reminders to whoever holds a file (at most once per day per file). Every reminder is recorded in the audit log.

**Dashboards and analysis**
- Group and per-company dashboards built from approved figures only.
- A Saudization forecast, a "what if we hire X Saudis?" simulator, a scorecard per company and an early warning when a company's Nitaqat band is about to drop.
- Corrective actions raised from any non-compliant indicator or comment, with an owner, a due date and a status, shown on a board.

**Calendar and reminders**
- Monthly regulatory deadlines (WPS, GOSI, Qiwa, …), certificate expiries and action due dates, with filters and an `.ics` export for Outlook or Google Calendar.
- Optional document-expiry tracking (iqamas, work permits, health certificates). Only the company's HR and the owner can see it.

**Notifications**
- An in-app notification bell, optional email notifications and a daily digest.
- Web Push notifications to phones and desktops. The platform installs as a PWA and has an offline page.

**Reporting and archiving**
- An evidence pack: a ZIP for a period and a company with the approved figures, all attachments and the approval trail.
- A monthly report emailed automatically when all companies are approved, or on a set day.
- A retention policy that removes attachments older than a set period (12 months minimum) after a preview. Approved figures are always kept.

**Usability**
- Arabic (RTL) and English interfaces, plus light, dark and system themes.
- Quick search (`Ctrl + K` or `/`), and deep links that keep the company, tab, period and section.
- A responsive layout with a side menu on phones.

## Roles and permissions

All permissions are enforced **on the server** in `src/rules.js`, not only in the browser.

| Role | What they can do |
|---|---|
| **Owner** (Head of Human Capital) | Everything. Final approval, all settings and all companies. The only role that can add or remove admins. The first account created becomes the owner. |
| **Platform admin** | The same as the owner, except managing admins and the owner account. |
| **Company manager** | Reads their companies' files. Endorses or returns submitted files under their own name. Cannot change the figures, and cannot endorse a file they helped prepare. |
| **HR representative** | Reads and writes their companies' files. Saves drafts and submits under their own name. Cannot edit figures after submitting. |
| **Group leadership** | Read-only access to all companies. Cannot see document expiries (personal data). |
| **Account with no role** | Sees company names only. Cannot list users or upload files. |

Additional server rules:
- File comments can only be added, and each one carries its author's name.
- Corrective actions are written by the company team. Only their creator or the owner can delete them.
- The audit log is append-only. The actor and the time are set by the server, not by the browser.
- A file's history keeps its earlier entries. New entries can only be added in the writer's own name and with the current time.
- Approval writes are atomic. If someone else changed the file at the same moment, the write is rejected (HTTP 409) instead of overwriting their change.

## Approval workflow

```mermaid
flowchart LR
    D[Draft] -->|HR submits| S[Submitted]
    S -->|Company manager endorses| E[Endorsed]
    S -->|Manager returns| R[Returned]
    E -->|Group HCM approves| A[Approved]
    E -->|HCM returns| R
    R -->|HR fixes and resubmits| S
```

Only **approved** files feed the dashboards, forecasts, reports and evidence packs. Each approved version is kept, so later changes can be compared with it.

## Tech stack

| Layer | Technology |
|---|---|
| Runtime | Node.js **22.13 or newer** (uses the built-in `node:sqlite`) |
| Web server | Express 4 |
| Database | SQLite (WAL mode), one file: `data/platform.db` |
| Frontend | Plain HTML, CSS and JavaScript (`public/`) with no build step. SheetJS handles Excel import. |
| Live updates | Server-Sent Events (SSE) |
| Email | Nodemailer (SMTP) |
| Push | Web Push (VAPID) |
| Other packages | `qrcode` (2FA setup), `selfsigned` (local HTTPS) |

## Quick start

**Requirements:** Node.js 22.13 or newer. Check with `node -v`.

```bash
npm install
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm start
```

Open **http://localhost:3000**.

1. **The first account you create becomes the platform owner.** Create it right away.
2. Self-registration accepts company email domains only (default `asc.sa`, see `ALLOWED_EMAIL_DOMAINS`).
3. The owner assigns roles and companies from **Admin → Users and permissions**.

On Windows you can also double-click `start.bat` (HTTP) or `start-https.bat` (HTTPS on port 3443).

**Demo data** (for testing only, never on live data):

```bash
DATA_DIR=./demo-data npm run demo
DATA_DIR=./demo-data npm start
```

## Configuration

Settings are environment variables. The platform reads them from `.env` in the project folder on every start, including when a host runs `node server.js` directly (cPanel, pm2, systemd). A variable already set by the host always takes precedence over `.env`.

**Core**

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port. |
| `DATA_DIR` | `./data` | Folder for the database, uploads, keys and logs. Keep it **outside** any public web folder. |
| `APP_URL` | — | The address users open the platform with. Used in email links and Google sign-in. |
| `TRUST_PROXY` | unset | Set to `true` when running behind a reverse proxy (Nginx, Caddy, cPanel, a load balancer). Leave it unset when the app faces users directly. |
| `LOG_TO_FILE` | on when not run in a terminal | When the app runs without a console (service, host), logs go to `data/logs/server.log`. Set to `false` to stop that. |

**Accounts and sessions**

| Variable | Default | Description |
|---|---|---|
| `ALLOW_SIGNUP` | `true` | Set to `false` to close self-registration. Accounts are then created by admins. The first account can always be created. |
| `ALLOWED_EMAIL_DOMAINS` | `asc.sa` | Comma-separated domains allowed to self-register (also applies to first-time Google sign-in). An empty value allows any domain. Admins can create accounts with any email. |
| `SESSION_DAYS` | `14` | Maximum session length in days. |
| `SESSION_IDLE_MINUTES` | `60` | Sign-out after this many minutes of inactivity. |
| `COOKIE_SECURE` | auto | `true` forces the Secure cookie flag (HTTPS only). |
| `TOTP_KEY` | auto | Encryption key for 2FA secrets. If unset, a key is generated in `DATA_DIR/totp.key`. Paste that file's 64 characters here to move the key into the settings. See [Data, backups and restore](#data-backups-and-restore). |

**HTTPS (built-in)**

| Variable | Default | Description |
|---|---|---|
| `HTTPS` | `false` | `true` serves HTTPS on `HTTPS_PORT` and redirects HTTP to it. Leave it `false` when a proxy or host provides HTTPS. |
| `HTTPS_PORT` | `3443` | HTTPS port. |
| `HTTPS_CERT`, `HTTPS_KEY` | — | Paths to an official certificate and key. Without them, a self-signed certificate is created in `data/certs`. HSTS is enabled only with an official certificate. |

**Email (optional)**

| Variable | Description |
|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP server. `SMTP_HOST=log` prints emails to the console for testing. |
| `SMTP_USER`, `SMTP_PASS` | SMTP credentials. |
| `SMTP_FROM` | Sender, e.g. `Compliance Platform <hcm-platform@example.com>`. |

When email is enabled, the sign-in page shows **Forgot password?**. The reset link is valid for one hour.

**Backups**

| Variable | Default | Description |
|---|---|---|
| `BACKUP_DIR` | `DATA_DIR/backups` | Where daily backups go. Another drive or a synced folder is recommended. |
| `BACKUP_KEEP` | `14` | Number of daily backups to keep. |

**Google sign-in (optional)**

| Variable | Description |
|---|---|
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | OAuth client of type **Web application** from Google Cloud Console. Redirect URI: `<APP_URL>/api/auth/google/callback`. |
| `GOOGLE_ALLOWED_DOMAINS` | Restricts Google sign-in to these domains (falls back to `ALLOWED_EMAIL_DOMAINS`). |
| `GOOGLE_AUTO_CREATE` | `false` allows only existing accounts to sign in with Google. |

**Push notifications**

| Variable | Description |
|---|---|
| `PUSH_CONTACT` | Contact email sent with Web Push messages (optional). Push requires HTTPS with a trusted certificate, or `localhost`. |

## Deployment

> The platform needs a **persistent disk**, because the database is a file. It does not work on static hosts such as GitHub Pages or Netlify.

### Windows (background service)

| File | Purpose |
|---|---|
| `install-service.bat` | Installs a background service on port 3000 (right-click → Run as administrator). |
| `install-service-https.bat` | Same, with HTTPS on port 3443. |
| `service-status.bat` | Shows the service status and the last 20 log lines. |
| `uninstall-service.bat` | Removes the service. |
| `allow-network.bat` | Opens ports 3000 and 3443 in the Windows firewall (run once as administrator). |
| `update.bat` | One-click update from `hcm-platform.zip`. It backs up the database first and never touches `data` or `.env`. |

The service is registered in Task Scheduler as **HCM Compliance Platform**. It starts with the machine and restarts within a minute if it stops. Don't run `start.bat` while the service is running.

### Linux with Docker

```bash
docker compose up -d --build
```

Data is kept in the `hcm-data` volume. Put a reverse proxy that provides HTTPS (Nginx, Caddy) in front of the container, and keep `TRUST_PROXY=true`.

### Linux without Docker

Run `npm start` under a process manager (systemd or pm2). Point `DATA_DIR` to a persistent folder that is included in your backups.

### cPanel (Application Manager or Setup Node.js App)

This works only if the host offers **Node.js 22.13 or newer**. With **Application Manager** (Passenger), the startup file is `app.js`; with **Setup Node.js App** use `app.js` or `server.js`.

1. Upload the project **without** `node_modules`, `data` and `.env` to a folder **outside** `public_html`, e.g. `~/hcm-platform`.
2. Create an empty data folder, e.g. `~/hcm-data`.
3. In **Setup Node.js App**, create an application:
   - Application root: `hcm-platform`
   - Startup file: `server.js`
   - Mode: Production
4. Add these environment variables in the app settings (recommended over uploading a `.env` file):
   - `DATA_DIR`
   - `ALLOWED_EMAIL_DOMAINS`
   - `TRUST_PROXY=true`
   - `COOKIE_SECURE=true`
   - `APP_URL`
   - `HTTPS=false`
5. Click **Run NPM Install**, then **Restart**.
6. Make sure AutoSSL covers the domain.
7. Check the setup: open `https://<your-domain>/api/auth/config` and confirm it shows `"domains":["asc.sa"]`.

8. Add the two cron jobs below (**cPanel → Cron Jobs**).

**Cron jobs (important on cPanel).** The host stops the app after a few idle minutes. While it is stopped, daily backups, reminders and scheduled reports do not run. Two cron jobs fix this:

| Schedule | Command | Why |
|---|---|---|
| `*/5 * * * *` | `curl -fsS https://<your-domain>/healthz > /dev/null` | Keeps the app running, so reminders and reports go out on time. |
| `30 2 * * *` | `cd ~/hcm-platform && DATA_DIR=$HOME/hcm-data /opt/cpanel/ea-nodejs22/bin/node --disable-warning=ExperimentalWarning scripts/backup.js --if-needed` | Daily backup even if the app is stopped. Prints nothing when the day's backup already exists, so cron only emails you on a new backup or a failure. |

Adjust the domain, the folders and the Node path (`which node` in the cPanel terminal) to your server. Live updates may also be delayed by the host's buffering.

### Recommended production setup

- An always-on server: 2 vCPU, 4 GB RAM and 20 GB disk is enough.
- A fixed internal name (e.g. `hcm.example.local`) in `APP_URL`, with an official certificate in `HTTPS_CERT` / `HTTPS_KEY`.
- `BACKUP_DIR` on another disk or a network share that is part of your company backups.
- A dedicated SMTP mailbox for the platform.
- Internal network access only. The platform does not need to be exposed to the internet.

## Data, backups and restore

Everything the platform stores lives in `DATA_DIR`:

```
data/
├── platform.db           SQLite database (users, sessions, files, audit log, …)
├── platform.db-wal/-shm  SQLite write-ahead log (managed automatically)
├── uploads/              attachments and logos
├── backups/              daily backups (unless BACKUP_DIR is set)
├── totp.key              2FA encryption key (NOT included in backups)
├── vapid.json            Web Push keys
├── certs/                self-signed HTTPS certificate (if used)
└── logs/                 server log when running as a service
```

**Backups**
- Every day the platform saves a consistent copy of the database (`VACUUM INTO`) and the uploads. The latest `BACKUP_KEEP` copies are kept.
- Admins can list, download and create backups from **Admin → System**.
- Every new backup is opened and checked (`quick_check`). A damaged copy is deleted and the failure is logged.
- `node scripts/backup.js` makes a backup from the command line (safe while the platform runs). `--if-needed` skips it when today's backup exists; `--list` shows the backups. Use it in cron on hosts that stop idle apps.
- Backups live on the same server by default. Download one regularly (or point `BACKUP_DIR` to another disk) so a server failure does not take the data and the backups together.
- **Full copy:** in Admin → System, «نسخة كاملة» downloads a ZIP with `platform.db` and `uploads/` (uploaded logos). Attachments are stored inside the database, so this one file holds everything except `totp.key`.
- The platform remembers the last download. Admin → System warns when none was downloaded in the last 7 days, and admins get a weekly reminder.
- Keep a separate, secure copy of `totp.key` (or set `TOTP_KEY`). Without it, users' authenticator codes stop working after a restore. Admins can still reset 2FA for each user.
- To move the key into the settings: copy the 64 characters in `totp.key` into `TOTP_KEY` and restart. Existing 2FA keeps working, and the key no longer depends on the data folder. Admin → System shows where the key is kept.

**Restore**
1. Stop the platform (on cPanel: stop the app in Application Manager).
2. Copy the backup file over `data/platform.db`, keeping the same name (from a full ZIP: extract it, copy `platform.db`, and copy `uploads/` into the data folder). Stale `-wal` / `-shm` files are moved aside automatically.
3. Make sure the 2FA key is in place (`totp.key` in the data folder, or `TOTP_KEY`).
4. Start the platform.

**Reset everything:** stop the platform and delete (or move) `DATA_DIR`, and `BACKUP_DIR` if you set one. On the next start the platform is empty, and the first account becomes the owner. Built-in companies and their logos are part of the code and are not deleted.

## Security

**Authentication**
- Passwords are hashed with scrypt.
- Session tokens are stored hashed, in an HttpOnly, SameSite=Lax cookie that is Secure over HTTPS.
- Sessions sign out after inactivity, and changing a password signs out every other device.
- Two-step verification (TOTP) works with any authenticator app and comes with 8 one-time recovery codes. The owner can require it for admins and reset it for a user who lost their phone.
- 2FA secrets are encrypted at rest with AES-256-GCM. The key lives outside the database and outside the backups.
- A password-reset link does **not** bypass 2FA: accounts with 2FA must still enter their code.

**Abuse limits**
- Per IP: 20 failed sign-ins per 15 minutes, 10 new accounts per hour and 20 password-reset requests per hour.
- Per account: 10 wrong 2FA codes within 15 minutes lock the second step for 15 minutes, even across new sign-ins.

**Web protections**
- A strict Content Security Policy that allows only the platform's own scripts.
- CSRF protection: changes are refused when the `Origin` header is foreign or the browser marks the request as cross-site, and sign-out links from other sites are ignored.
- Reset links are built from `APP_URL` or the server's own address, never from the request's `Host` header.
- Attachments are limited to PDF, images and CSV and are served with their real type, so they can never run as a page. An attachment can be read only by people who can see a record that uses it.
- Exported CSV cells that start with `= + - @` are written as text, so spreadsheet formulas never run.
- Web Push is sent only to known browser push services, with at most 10 devices per user.

**Visibility for admins:** a sign-in log (successful and failed) and an error log in **Admin → System**. Each user can see their recent sign-ins and active devices in **Settings → Security**.

**Hardening checklist for production**
- [ ] Create the owner account immediately after the first deployment.
- [ ] Keep `ALLOWED_EMAIL_DOMAINS` set, or set `ALLOW_SIGNUP=false`. Registration does not verify email ownership, so review new accounts regularly.
- [ ] Keep `DATA_DIR` outside any public web folder.
- [ ] Set `TRUST_PROXY=true` only behind a proxy.
- [ ] Use HTTPS with a trusted certificate.
- [ ] Back up `totp.key` separately and protect the backup files.
- [ ] Require 2FA for admins.

## Command-line tools

```bash
npm run user -- list
npm run user -- create  --email hr@example.com --name "Sara" --password "Pass1234"
npm run user -- create  --email boss@example.com --name "Manager" --password "Pass1234" --owner
npm run user -- reset   --email hr@example.com --password "NewPass123"
npm run user -- owner   --email someone@example.com
npm run user -- disable --email old@example.com
npm run user -- enable  --email old@example.com
```

| Script | Description |
|---|---|
| `npm start` | Starts the server, loading `.env` if present. |
| `npm run dev` | Starts the server and restarts it when files change. |
| `npm run user -- …` | Account management (above). |
| `npm run demo` | Adds demo users and monthly files. `DEMO_PASSWORD` sets their password. Use it on a copy only. |
| `npm test` | Runs the automated test suite. |

## Branding and logos

| Asset | Location |
|---|---|
| Group logo (top bar and sign-in page) | `public/logo.png`, with `public/logo-dark.png` for dark mode |
| Default company logos | `public/logos/<key>.png`, with `<key>-dark.png` for dark mode |
| Browser tab and app icons | `public/favicon.ico`, `public/icons/` |

The owner can also upload a logo for any company from the admin screen. To go back to the built-in logos, use **Admin → Companies → Use approved logos**.

## Testing

```bash
npm test
```

The suite starts the real server on a temporary database and an unused port, so your data is never touched. It covers:
- accounts, 2FA, password reset and sessions
- permissions and the approval workflow
- corrective actions, imports, evidence packs, reports and reminders
- sign-in logs, rate limits, CSP, CSRF, push restrictions and CSV injection

## Project structure

```
server.js              HTTP/HTTPS server, security headers, static files, schedulers
src/
  env.js               Node version check and .env loading (loaded first)
  db.js                SQLite connection, schema and migrations
  auth.js              accounts, password hashing (scrypt), sessions, cookies
  security.js          TOTP 2FA, encrypted secrets, recovery codes, sign-in log
  rules.js             server-side permission rules for every collection
  api.js               REST API, live updates (SSE), Google sign-in
  notify.js            notifications and scheduled reminders
  push.js              Web Push
  exports.js           evidence packs, monthly report, retention policy
  mailer.js            SMTP email
  backup.js            daily backups (checked after each copy)
  paths.js             data folder locations
  events.js            live-update fan-out
  tls.js               self-signed certificate for local HTTPS
  zip.js               ZIP writer for evidence packs
  errlog.js            error log
public/
  index.html           application shell (js/app.js, css/app.css)
  login.html           sign-in, registration, reset and 2FA pages
  runtime.js           client data layer that talks to the API
  sw.js                service worker (PWA and offline page)
  vendor/              SheetJS for Excel import
scripts/
  user.js              account management CLI
  backup.js            backup from the command line / cron
  seed-demo.js         demo data
  windows/             service install, status, uninstall and update scripts
test/api.test.js       end-to-end API tests
Dockerfile, docker-compose.yml
```

## API overview

All endpoints are under `/api` and use JSON. Everything except `/api/auth/*` requires a session cookie.

| Area | Endpoints |
|---|---|
| Authentication | `GET /auth/config` · `POST /auth/register` · `POST /auth/login` · `POST /auth/2fa` · `POST /auth/forgot` · `POST /auth/reset` · `POST /auth/logout` · `POST /auth/password` · `GET /auth/google` |
| Current user | `GET /me` · `GET /me/security` · `POST /me/logout-others` · `GET/PUT /me/prefs` |
| Two-step verification | `POST /2fa/setup` · `POST /2fa/enable` · `POST /2fa/disable` |
| Data | `GET /db/doc` · `POST /db/query` · `POST /db/commit` (atomic, checked by `rules.js`) · `POST /assets` |
| Live updates | `GET /events` (SSE) |
| Notifications | `GET /notifications` · `POST /notifications/read` · `/push/*` |
| Administration | `/admin/users` · `/admin/logins` · `/admin/errors` · `/admin/system` · `/admin/backups` · `/admin/evidence` · `/admin/report/*` · `/admin/retention/*` · `/admin/remind` · `/admin/test-mail` |

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| The app stops with "Node.js … is too old" | Node.js is older than 22.13. Upgrade Node. |
| "Port already in use" | Another copy, or the Windows service, is already running. Stop it first. |
| You sign in and are sent back to the sign-in page | `COOKIE_SECURE=true` without HTTPS, or a proxy without `TRUST_PROXY=true`. |
| Registration says only work email is allowed | That is `ALLOWED_EMAIL_DOMAINS` working. Use a company email, or have an admin create the account. |
| Authenticator codes fail after moving servers | `totp.key` (or `TOTP_KEY`) was not moved. Restore it, or reset 2FA for the affected users. |
| No "Forgot password?" link | SMTP is not configured. |
| Push notifications cannot be enabled | They need HTTPS with a trusted certificate, or `localhost`. |
| A browser warning on `https://…:3443` | The self-signed certificate. Click Advanced → Continue, or set `HTTPS_CERT` / `HTTPS_KEY`. |

---

Private, internal software. All rights reserved.
