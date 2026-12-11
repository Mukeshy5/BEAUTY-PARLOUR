const mongoose = require('mongoose')

async function openAppointments() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017'
  const options = {
    dbName: process.env.MONGODB_DB || 'annu_beauty_parlour',
    serverSelectionTimeoutMS: 5000,
  }
  if (/^mongodb:\/\/(?:[^/]*@)?localhost(?=[:/?,]|$)/i.test(uri)) options.family = 4

  const connection = mongoose.createConnection()
  try {
    await connection.openUri(uri, options)
    const appointments = connection.db.collection('appointments')
    await appointments.createIndex({ request_id: 1 }, { unique: true })
    await appointments.createIndex({ reference: 1 }, { unique: true })
    return { connection, appointments }
  } catch (error) {
    await connection.close()
    throw error
  }
}

module.exports = { openAppointments }
