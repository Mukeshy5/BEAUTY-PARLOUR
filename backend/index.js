const { randomBytes } = require('node:crypto')
const { existsSync } = require('node:fs')
const { extname, resolve } = require('node:path')
const express = require('express')
const helmet = require('helmet')
const { cleanAppointment, appointmentErrors } = require('../shared/appointment.mjs')
const { openAppointments } = require('./appointments')

const envFile = resolve(__dirname, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const app = express()

app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }))
app.use('/api', (_request, response, next) => {
  response.set('Cache-Control', 'no-store')
  next()
})
app.use('/api', express.json({ limit: '8kb' }))

app.get('/api/health', (request, response) => {
  if (request.app.locals.database.connection.readyState !== 1) {
    return response.status(503).json({ status: 'unavailable' })
  }
  return response.json({ status: 'ok' })
})

app.post('/api/appointments', async (request, response) => {
  const appointment = cleanAppointment(request.body)
  const requestId = request.body?.requestId

  if (typeof requestId !== 'string' || !/^[0-9a-f]{32}$/i.test(requestId)) {
    return response.status(400).json({ message: 'Invalid booking request. Refresh the page and try again.' })
  }

  const { appointments } = request.app.locals.database
  const match = { request_id: requestId }
  let saved = await appointments.findOne(match)
  let created = false

  if (!saved) {
    const fields = appointmentErrors(appointment)
    if (Object.keys(fields).length) {
      return response.status(422).json({ message: 'Check the highlighted fields and try again.', fields })
    }

    const document = {
      ...appointment,
      reference: `ANNU-${randomBytes(8).toString('hex').toUpperCase()}`,
      status: 'pending',
      created_at: new Date(),
    }
    try {
      const result = await appointments.updateOne(match, { $setOnInsert: document }, { upsert: true })
      created = result.upsertedCount === 1
    } catch (error) {
      if (error.code !== 11000 || !error.keyPattern?.request_id) throw error
    }
    saved = await appointments.findOne(match)
  }

  if (Object.entries(appointment).some(([key, value]) => saved[key] !== value)) {
    return response.status(409).json({ message: 'This request reference was already used. Please submit again.' })
  }

  return response.status(created ? 201 : 200).json({ reference: saved.reference, status: saved.status })
})

app.use('/api', (_request, response) => response.status(404).json({ message: 'API endpoint not found.' }))

const frontend = resolve(__dirname, '../frontend/dist')
const indexFile = resolve(frontend, 'index.html')
if (existsSync(indexFile)) {
  app.use(express.static(frontend))
  app.use((request, response, next) => {
    if (request.method !== 'GET' || extname(request.path) || !request.accepts('html')) return next()
    return response.sendFile(indexFile)
  })
}

app.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return response.status(error.status).json({ message: 'The appointment request could not be read.' })
  }
  console.error('Request failed:', error.code || error.name)
  return response.status(500).json({ message: 'We could not save your request. Please try again.' })
})

async function start() {
  const database = await openAppointments()
  app.locals.database = database
  const port = Number(process.env.PORT || 4000)
  const host = process.env.HOST || '127.0.0.1'
  const server = app.listen(port, host, () => console.log(`Annu Beauty Parlour server listening at http://${host}:${server.address().port}`))
  server.once('error', (error) => {
    console.error('Unable to start the HTTP server:', error.code || error.name)
    process.exitCode = 1
    void database.connection.close()
  })
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(() => { void database.connection.close() }))
  }
}

start().catch((error) => {
  console.error('Unable to connect to MongoDB. Check the MongoDB service and backend/.env.', error.code || error.name)
  process.exitCode = 1
})
