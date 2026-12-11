const { existsSync } = require('node:fs')
const { resolve } = require('node:path')
const { openAppointments } = require('./appointments')

const envFile = resolve(__dirname, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

async function list() {
  const { connection, appointments } = await openAppointments()
  try {
    const rows = await appointments.find({}, { projection: { _id: 0, request_id: 0 } })
      .sort({ date: 1, time: 1, created_at: 1 }).toArray()
    console.log(JSON.stringify(rows, null, 2))
  } finally {
    await connection.close()
  }
}

list().catch((error) => {
  console.error('Unable to read appointments from MongoDB.', error.code || error.name)
  process.exitCode = 1
})
