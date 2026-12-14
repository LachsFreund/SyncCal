const express = require('express')
const cookieParser = require('cookie-parser')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { Pool } = require('pg')

const { ACCESS_KEY, JWT_SECRET, DATABASE_URL, PORT = 3000 } = process.env

if (!ACCESS_KEY || !JWT_SECRET || !DATABASE_URL) {
  console.error('ACCESS_KEY, JWT_SECRET und DATABASE_URL müssen gesetzt sein.')
  process.exit(1)
}

const ALLOWED_PRIORITIES = ['normal', 'important', 'urgent']
const ALLOWED_STATUSES = ['idea', 'progress', 'open']
const SESSION_COOKIE = 'session'
const UNIQUE_VIOLATION = '23505'

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: /localhost|127\.0\.0\.1/.test(DATABASE_URL) ? false : { rejectUnauthorized: false },
})

const query = (sql, params) => pool.query(sql, params)

async function setupDatabase() {
  await query(`CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en', timezone TEXT NOT NULL DEFAULT 'Europe/London',
    time_format TEXT NOT NULL DEFAULT '24')`)
  await query(`CREATE TABLE IF NOT EXISTS events(
    id SERIAL PRIMARY KEY, title TEXT NOT NULL, notes TEXT DEFAULT '',
    event_date DATE NOT NULL, deadline TIMESTAMPTZ,
    created_by INT NOT NULL REFERENCES users(id) ON DELETE CASCADE)`)
  await query(`ALTER TABLE events ADD COLUMN IF NOT EXISTS priority TEXT NOT NULL DEFAULT 'normal'`)
  await query(`ALTER TABLE events ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'open'`)
  await query(`CREATE TABLE IF NOT EXISTS event_done(
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY(event_id,user_id))`)
  await query(`CREATE TABLE IF NOT EXISTS event_users(
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE CASCADE, PRIMARY KEY(event_id,user_id))`)
}

const EVENT_SELECT_SQL = `SELECT e.id,e.title,e.notes,to_char(e.event_date,'YYYY-MM-DD') AS event_date,e.deadline,e.priority,e.status,e.created_by,
  (SELECT username FROM users WHERE id=e.created_by) AS creator,
  COALESCE((SELECT json_agg(user_id) FROM event_users WHERE event_id=e.id),'[]') AS users,
  COALESCE((SELECT json_agg(user_id) FROM event_done WHERE event_id=e.id),'[]') AS done FROM events e`

const isAccessKeyValid = (givenKey) => {
  const givenHash = crypto.createHash('sha256').update(String(givenKey || '')).digest()
  const expectedHash = crypto.createHash('sha256').update(ACCESS_KEY).digest()

  return crypto.timingSafeEqual(givenHash, expectedHash)
}

const isValidTimezone = (timeZone) => {
  try {
    new Intl.DateTimeFormat('en', { timeZone })
    return !!timeZone
  } catch {
    return false
  }
}

const toPublicUser = (user) => ({
  id: user.id,
  username: user.username,
  language: user.language,
  timezone: user.timezone,
  time_format: user.time_format,
})

const handleErrors = (routeHandler) => (req, res) =>
  routeHandler(req, res).catch((error) => {
    console.error(error)
    res.status(500).json({ error: 'server' })
  })
  
const SERVER_START_ID = crypto.randomBytes(8).toString('hex') // neu bei jedem Serverstart -> alte Sitzungen werden ungültig

const setSessionCookie = (res, user, stayLoggedIn) => {
  const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' || !!process.env.RENDER,
  }

  if (stayLoggedIn) cookieOptions.maxAge = 14 * 864e5 // ohne "angemeldet bleiben": Cookie gilt nur bis zum Schließen des Browsers

  res.cookie(SESSION_COOKIE, jwt.sign({ id: user.id, bootId: SERVER_START_ID }, JWT_SECRET, { expiresIn: '14d' }), cookieOptions)
}

async function requireLogin(req, res, next) {
  try {
    const { id, bootId } = jwt.verify(req.cookies[SESSION_COOKIE], JWT_SECRET)

    if (bootId !== SERVER_START_ID) throw 0

    const result = await query('SELECT * FROM users WHERE id=$1', [id])

    if (!result.rows[0]) throw 0

    req.user = result.rows[0]
    next()
  } catch {
    res.status(401).json({ error: 'auth' })
  }
}

const app = express()

app.use(express.json())
app.use(cookieParser())

const liveClients = new Set()

function notifyAllClients() {
  for (const client of liveClients) {
    try {
      client.write('data: changed\n\n')
    } catch {
      liveClients.delete(client)
    }
  }
}

app.use('/api', (req, res, next) => {
  const changesEvents = req.method !== 'GET' && (req.path.startsWith('/events') || req.path === '/register')

  if (changesEvents) {
    res.on('finish', () => {
      if (res.statusCode < 400) notifyAllClients()
    })
  }

  next()
})

app.use(express.static('dist'))



app.post('/api/register', handleErrors(async (req, res) => {
  const { username, password, accessKey, language, timezone, remember } = req.body

  if (!isAccessKeyValid(accessKey)) return res.status(403).json({ error: 'key' })
  if (!/^[\w.-]{3,30}$/.test(username || '') || (password || '').length < 6) return res.status(400).json({ error: 'invalid' })

  try {
    const result = await query('INSERT INTO users(username,password_hash,language,timezone) VALUES($1,$2,$3,$4) RETURNING *', [
      username,
      await bcrypt.hash(password, 10),
      /^[a-z]{2,3}$/.test(language || '') ? language : 'en',
      isValidTimezone(timezone) ? timezone : 'Europe/Berlin',
    ])

    setSessionCookie(res, result.rows[0], !!remember)
    res.json(toPublicUser(result.rows[0]))
  } catch (error) {
    const isUsernameTaken = error.code === UNIQUE_VIOLATION

    res.status(isUsernameTaken ? 409 : 500).json({ error: isUsernameTaken ? 'taken' : 'server' })
  }
}))

app.post('/api/login', handleErrors(async (req, res) => {
  const { username, password, accessKey, remember } = req.body
  const result = await query('SELECT * FROM users WHERE lower(username)=lower($1)', [username || ''])
  const account = result.rows[0]

  const isLoginValid = isAccessKeyValid(accessKey) & (account ? await bcrypt.compare(password || '', account.password_hash) : false)

  if (!isLoginValid) return res.status(401).json({ error: 'login' })

  setSessionCookie(res, account, !!remember)
  res.json(toPublicUser(account))
}))

app.post('/api/logout', (req, res) => {
  res.clearCookie(SESSION_COOKIE)
  res.json({ ok: true })
})

app.get('/api/me', requireLogin, (req, res) => res.json(toPublicUser(req.user)))

app.put('/api/me', requireLogin, handleErrors(async (req, res) => {
  const { language, timezone, time_format } = req.body

  if (!/^[a-z]{2,3}$/.test(language || '') || !['12', '24'].includes(time_format) || !isValidTimezone(timezone)) {
    return res.status(400).json({ error: 'invalid' })
  }

  const result = await query('UPDATE users SET language=$1,timezone=$2,time_format=$3 WHERE id=$4 RETURNING *', [language, timezone, time_format, req.user.id])

  res.json(toPublicUser(result.rows[0]))
}))

app.get('/api/users', requireLogin, handleErrors(async (req, res) => {
  res.json((await query('SELECT id,username FROM users ORDER BY username')).rows)
}))



app.get('/api/events', requireLogin, handleErrors(async (req, res) => {
  const result = await query(
    `${EVENT_SELECT_SQL} WHERE e.created_by=$1 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$1) ORDER BY e.event_date, e.deadline`,
    [req.user.id],
  )

  res.json(result.rows)
}))



async function saveEvent(req, res, eventId) {
  const { title, notes = '', event_date: eventDate, deadline = null, users = [], priority = 'normal', status = 'open' } = req.body
  const priorityValue = ALLOWED_PRIORITIES.includes(priority) ? priority : 'normal'
  const statusValue = ALLOWED_STATUSES.includes(status) ? status : 'open'

  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate || '')) return res.status(400).json({ error: 'invalid' })

  const assignedUserIds = [...new Set((users || []).map(Number).filter(Number.isInteger))]

  if (eventId) {
    const result = await query(
      'UPDATE events SET title=$1,notes=$2,event_date=$3,deadline=$4,priority=$7,status=$8 WHERE id=$5 AND created_by=$6 RETURNING id',
      [title, notes, eventDate, deadline, eventId, req.user.id, priorityValue, statusValue],
    )

    if (!result.rows[0]) return res.status(404).json({ error: 'notfound' })

    await query('DELETE FROM event_users WHERE event_id=$1', [eventId])
  } else {
    const result = await query(
      'INSERT INTO events(title,notes,event_date,deadline,created_by,priority,status) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id',
      [title, notes, eventDate, deadline, req.user.id, priorityValue, statusValue],
    )

    eventId = result.rows[0].id
  }

  if (assignedUserIds.length) {
    await query('INSERT INTO event_users SELECT $1,id FROM users WHERE id=ANY($2) ON CONFLICT DO NOTHING', [eventId, assignedUserIds])
  }

  res.json((await query(`${EVENT_SELECT_SQL} WHERE e.id=$1`, [eventId])).rows[0])
}

app.post('/api/events', requireLogin, handleErrors((req, res) => saveEvent(req, res)))
app.put('/api/events/:id', requireLogin, handleErrors((req, res) => saveEvent(req, res, +req.params.id)))

app.get('/api/stream', requireLogin, (req, res) => {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' })
  res.flushHeaders()
  res.write('retry: 5000\n\n')
  liveClients.add(res)

  const keepAliveTimer = setInterval(() => {
    try {
      res.write(': ping\n\n')
    } catch {}
  }, 25000)

  req.on('close', () => {
    clearInterval(keepAliveTimer)
    liveClients.delete(res)
  })
})



app.put('/api/events/:id/done', requireLogin, handleErrors(async (req, res) => {
  const eventId = +req.params.id
  const visibleRows = await query(
    'SELECT 1 FROM events e WHERE e.id=$1 AND (e.created_by=$2 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$2))',
    [eventId, req.user.id],
  )

  if (!visibleRows.rows[0]) return res.status(404).json({ error: 'notfound' })

  if (req.body.done) {
    await query('INSERT INTO event_done(event_id,user_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [eventId, req.user.id])
  } else {
    await query('DELETE FROM event_done WHERE event_id=$1 AND user_id=$2', [eventId, req.user.id])
  }

  res.json((await query(`${EVENT_SELECT_SQL} WHERE e.id=$1`, [eventId])).rows[0])
}))



app.put('/api/events/:id/status', requireLogin, handleErrors(async (req, res) => {
  const eventId = +req.params.id

  if (!ALLOWED_STATUSES.includes(req.body.status)) return res.status(400).json({ error: 'invalid' })

  const result = await query(
    'UPDATE events e SET status=$3 WHERE e.id=$1 AND (e.created_by=$2 OR EXISTS(SELECT 1 FROM event_users x WHERE x.event_id=e.id AND x.user_id=$2)) RETURNING e.id',
    [eventId, req.user.id, req.body.status],
  )

  if (!result.rows[0]) return res.status(404).json({ error: 'notfound' })

  res.json((await query(`${EVENT_SELECT_SQL} WHERE e.id=$1`, [eventId])).rows[0])
}))

// Löschen darf nur der Ersteller (bei fremden Terminen passiert nichts, die Antwort ist trotzdem "ok")
app.delete('/api/events/:id', requireLogin, handleErrors(async (req, res) => {
  await query('DELETE FROM events WHERE id=$1 AND created_by=$2', [req.params.id, req.user.id])
  res.json({ ok: true })
}))

setupDatabase().then(() => app.listen(PORT, () => console.log('Läuft auf Port ' + PORT)))