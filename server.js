const express = require('express');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { Pool } = require('pg');

const { ACCESS_KEY, JWT_SECRET, DATABASE_URL, PORT = 3000 } = process.env;
if (!ACCESS_KEY || !JWT_SECRET || !DATABASE_URL) {
  console.error('ACCESS_KEY, JWT_SECRET und DATABASE_URL müssen gesetzt sein.');
  process.exit(1);
}
const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: /localhost|127\.0\.0\.1/.test(DATABASE_URL) ? false : { rejectUnauthorized: false },
});
const q = (sql, p) => pool.query(sql, p);

const keyOk = (k) => {
  const a = crypto.createHash('sha256').update(String(k || '')).digest();
  const b = crypto.createHash('sha256').update(ACCESS_KEY).digest();
  return crypto.timingSafeEqual(a, b);
};

async function init() {
  await q(`CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en', timezone TEXT NOT NULL DEFAULT 'Europe/London',
    time_format TEXT NOT NULL DEFAULT '24')`);
  await q(`CREATE TABLE IF NOT EXISTS events(
    id SERIAL PRIMARY KEY, title TEXT NOT NULL, notes TEXT DEFAULT '',
    event_date DATE NOT NULL, deadline TIMESTAMPTZ,
    created_by INT NOT NULL REFERENCES users(id) ON DELETE CASCADE)`);
  await q(`ALTER TABLE events ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'normal'`);
  await q(`ALTER TABLE events ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'open'`);
  await q(`CREATE TABLE IF NOT EXISTS event_done(
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY(event_id,user_id))`);
  await q(`CREATE TABLE IF NOT EXISTS event_users(
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY(event_id,user_id))`);
}

const app = express();
app.use(express.json());
app.use(cookieParser());
// --- Live-Updates: alle verbundenen Browser laden neu, sobald sich Termine ändern (Server-Sent Events)
const streams = new Set();
function broadcast() { for (const r of streams) { try { r.write('data: changed\n\n'); } catch { streams.delete(r); } } }
app.use('/api', (req, res, next) => {
  if (req.method !== 'GET' && (req.path.startsWith('/events') || req.path === '/register')) {
    res.on('finish', () => { if (res.statusCode < 400) broadcast(); });
  }
  next();
});
app.use(express.static('dist'));

const validTz = (z) => { try { new Intl.DateTimeFormat('en', { timeZone: z }); return !!z; } catch { return false; } };
const publicUser = (u) => ({ id: u.id, username: u.username, language: u.language, timezone: u.timezone, time_format: u.time_format });
const BOOT = crypto.randomBytes(8).toString('hex'); // neu bei jedem Serverstart -> alte Sessions werden ungültig
const setCookie = (res, u, remember) => {
  const opt = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' || !!process.env.RENDER };
  if (remember) opt.maxAge = 14 * 864e5; // ohne "angemeldet bleiben": Session-Cookie
  res.cookie('t', jwt.sign({ id: u.id, b: BOOT }, JWT_SECRET, { expiresIn: '14d' }), opt);
};

async function auth(req, res, next) {
  try {
    const { id, b } = jwt.verify(req.cookies.t, JWT_SECRET);
    if (b !== BOOT) throw 0;
    const r = await q('SELECT * FROM users WHERE id=$1', [id]);
    if (!r.rows[0]) throw 0;
    req.user = r.rows[0];
    next();
  } catch { res.status(401).json({ error: 'auth' }); }
}
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => { console.error(e); res.status(500).json({ error: 'server' }); });

app.post('/api/register', wrap(async (req, res) => {
  const { username, password, accessKey, language, timezone } = req.body;
  if (!keyOk(accessKey)) return res.status(403).json({ error: 'key' });
  if (!/^[\w.-]{3,30}$/.test(username || '') || (password || '').length < 6) return res.status(400).json({ error: 'invalid' });
  try {
    const r = await q('INSERT INTO users(username,password_hash,language,timezone) VALUES($1,$2,$3,$4) RETURNING *', [username, await bcrypt.hash(password, 10), /^[a-z]{2,3}$/.test(language || '') ? language : 'en', validTz(timezone) ? timezone : 'Europe/Berlin']);
    setCookie(res, r.rows[0], !!req.body.remember);
    res.json(publicUser(r.rows[0]));
  } catch (e) { res.status(e.code === '23505' ? 409 : 500).json({ error: e.code === '23505' ? 'taken' : 'server' }); }
}));

app.post('/api/login', wrap(async (req, res) => {
  const { username, password, accessKey } = req.body;
  const r = await q('SELECT * FROM users WHERE lower(username)=lower($1)', [username || '']);
  const u = r.rows[0];
  const ok = keyOk(accessKey) & (u ? await bcrypt.compare(password || '', u.password_hash) : false);
  if (!ok) return res.status(401).json({ error: 'login' });
  setCookie(res, u, !!req.body.remember);
  res.json(publicUser(u));
}));

app.post('/api/logout', (req, res) => { res.clearCookie('t'); res.json({ ok: true }); });
app.get('/api/me', auth, (req, res) => res.json(publicUser(req.user)));

app.put('/api/me', auth, wrap(async (req, res) => {
  const { language, timezone, time_format } = req.body;
  if (!/^[a-z]{2,3}$/.test(language || '') || !['12', '24'].includes(time_format) || !validTz(timezone)) return res.status(400).json({ error: 'invalid' });
  const r = await q('UPDATE users SET language=$1,timezone=$2,time_format=$3 WHERE id=$4 RETURNING *', [language, timezone, time_format, req.user.id]);
  res.json(publicUser(r.rows[0]));
}));

app.get('/api/users', auth, wrap(async (req, res) => {
  res.json((await q('SELECT id,username FROM users ORDER BY username')).rows);
}));

const STATUSES = ['idea', 'progress', 'open'];
const eventSelect = `SELECT e.id,e.title,e.notes,to_char(e.event_date,'YYYY-MM-DD') AS event_date,e.deadline,e.priority,e.status,e.created_by,
  (SELECT username FROM users WHERE id=e.created_by) AS creator,
  COALESCE((SELECT json_agg(user_id) FROM event_users WHERE event_id=e.id),'[]') AS users,
  COALESCE((SELECT json_agg(user_id) FROM event_done WHERE event_id=e.id),'[]') AS done FROM events e`;

app.get('/api/events', auth, wrap(async (req, res) => {
  const r = await q(`${eventSelect} WHERE e.created_by=$1 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$1) ORDER BY e.event_date, e.deadline`, [req.user.id]);
  res.json(r.rows);
}));

async function save(req, res, id) {
  const { title, notes = '', event_date, deadline = null, users = [], priority = 'normal', status = 'open' } = req.body;
  const pr = ['normal', 'important', 'urgent'].includes(priority) ? priority : 'normal';
  const st = STATUSES.includes(status) ? status : 'open';
  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(event_date || '')) return res.status(400).json({ error: 'invalid' });
  const ids = [...new Set((users || []).map(Number).filter(Number.isInteger))];
  if (id) {
    const r = await q('UPDATE events SET title=$1,notes=$2,event_date=$3,deadline=$4,priority=$7,status=$8 WHERE id=$5 AND created_by=$6 RETURNING id', [title, notes, event_date, deadline, id, req.user.id, pr, st]);
    if (!r.rows[0]) return res.status(404).json({ error: 'notfound' });
    await q('DELETE FROM event_users WHERE event_id=$1', [id]);
  } else {
    id = (await q('INSERT INTO events(title,notes,event_date,deadline,created_by,priority,status) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id', [title, notes, event_date, deadline, req.user.id, pr, st])).rows[0].id;
  }
  if (ids.length) await q('INSERT INTO event_users SELECT $1,id FROM users WHERE id=ANY($2) ON CONFLICT DO NOTHING', [id, ids]);
  res.json((await q(`${eventSelect} WHERE e.id=$1`, [id])).rows[0]);
}

app.post('/api/events', auth, wrap((req, res) => save(req, res)));
app.put('/api/events/:id', auth, wrap((req, res) => save(req, res, +req.params.id)));
app.get('/api/stream', auth, (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
  res.flushHeaders();
  res.write('retry: 5000\n\n');
  streams.add(res);
  const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch {} }, 25000);
  req.on('close', () => { clearInterval(ping); streams.delete(res); });
});

app.put('/api/events/:id/done', auth, wrap(async (req, res) => {
  const id = +req.params.id;
  const vis = await q('SELECT 1 FROM events e WHERE e.id=$1 AND (e.created_by=$2 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$2))', [id, req.user.id]);
  if (!vis.rows[0]) return res.status(404).json({ error: 'notfound' });
  if (req.body.done) await q('INSERT INTO event_done(event_id,user_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [id, req.user.id]);
  else await q('DELETE FROM event_done WHERE event_id=$1 AND user_id=$2', [id, req.user.id]);
  res.json((await q(`${eventSelect} WHERE e.id=$1`, [id])).rows[0]);
}));

app.put('/api/events/:id/status', auth, wrap(async (req, res) => {
  const id = +req.params.id;
  if (!STATUSES.includes(req.body.status)) return res.status(400).json({ error: 'invalid' });
  const r = await q('UPDATE events e SET status=$3 WHERE e.id=$1 AND (e.created_by=$2 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$2)) RETURNING e.id', [id, req.user.id, req.body.status]);
  if (!r.rows[0]) return res.status(404).json({ error: 'notfound' });
  res.json((await q(`${eventSelect} WHERE e.id=$1`, [id])).rows[0]);
}));

app.delete('/api/events/:id', auth, wrap(async (req, res) => {
  await q('DELETE FROM events WHERE id=$1 AND created_by=$2', [req.params.id, req.user.id]);
  res.json({ ok: true });
}));

init().then(() => app.listen(PORT, () => console.log('Läuft auf Port ' + PORT)));
