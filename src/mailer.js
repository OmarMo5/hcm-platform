'use strict';
/*
 * Outgoing email. Configure with SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM.
 * SMTP_HOST=log prints messages to the console instead of sending (useful for testing).
 */
const nodemailer = require('nodemailer');
let transport = null;
const enabled = () => !!process.env.SMTP_HOST;
function get() {
  if (transport) return transport;
  if (process.env.SMTP_HOST === 'log') transport = nodemailer.createTransport({ jsonTransport: true });
  else transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
  return transport;
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function layout(title, body, link, linkText) {
  return `<!doctype html><html lang="ar" dir="rtl"><body style="margin:0;background:#F3F4F6;font-family:Tahoma,Arial,sans-serif">
<div style="max-width:560px;margin:24px auto;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden">
<div style="background:#484D86;color:#fff;padding:14px 20px;font-weight:bold">منصة امتثال رأس المال البشري · مجموعة السلام القابضة</div>
<div style="padding:20px;color:#161616;line-height:1.8"><h2 style="margin:0 0 8px;font-size:18px">${esc(title)}</h2><p style="margin:0 0 16px;color:#4B5563">${esc(body)}</p>
${link ? `<a href="${esc(link)}" style="display:inline-block;background:#484D86;color:#fff;text-decoration:none;padding:10px 18px;border-radius:6px">${esc(linkText || 'فتح المنصة')}</a>` : ''}
</div></div></body></html>`;
}
async function sendHtml(to, subject, text, html) {
  if (!enabled() || !to) return false;
  try { const info = await get().sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER || 'hcm-platform@localhost', to, subject, text, html });
    if (process.env.SMTP_HOST === 'log') console.log('[mail]', to, '|', subject); return !!info; }
  catch (e) { console.error('[mail] failed:', e.message); return false; }
}
async function send(to, subject, text, link, linkText) {
  if (!enabled() || !to) return false;
  try {
    const info = await get().sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER || 'hcm-platform@localhost', to, subject,
      text: text + (link ? '\n\n' + link : ''), html: layout(subject, text, link, linkText)
    });
    if (process.env.SMTP_HOST === 'log') console.log('[mail]', to, '|', subject, '|', link || '');
    return !!info;
  } catch (e) { console.error('[mail] failed:', e.message); return false; }
}
const appUrl = () => (process.env.APP_URL || '').replace(/\/$/, '');
module.exports = { enabled, send, sendHtml, appUrl, esc };
