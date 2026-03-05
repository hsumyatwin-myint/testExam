import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'

import { connectDatabase } from './config/db.js'
import { Appointment } from './models/Appointment.js'
import { User } from './models/User.js'

const app = express()
const port = Number(process.env.PORT || 5050)
const reconnectDelayMs = 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    databaseConnected: mongoose.connection.readyState === 1,
    mongoReadyState: mongoose.connection.readyState,
    databaseName: mongoose.connection?.name || process.env.MONGODB_DB_NAME || 'test',
  })
})

app.use('/api', (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'Database is not connected. Try again shortly.' })
  }
  return next()
})

app.post('/api/userdata/add', async (req, res) => {
  try {
    const { fullName, email, password } = req.body

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'fullName, email, and password are required.' })
    }

    const existingUser = await User.findOne({ email: String(email).toLowerCase() }).lean()
    if (existingUser) {
      return res.status(409).json({ error: 'Email already exists.' })
    }

    const user = await User.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      password: String(password),
    })

    return res.status(201).json({
      message: 'User registered successfully.',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    })
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: 'Email already exists.' })
    }
    return res.status(500).json({ error: 'Failed to register user.' })
  }
})

app.post('/api/appointments/add', async (req, res) => {
  try {
    const { petName, date, time } = req.body

    if (!petName || !date || !time) {
      return res.status(400).json({ error: 'petName, date, and time are required.' })
    }

    const appointment = await Appointment.create({
      ...req.body,
      petName: String(petName).trim(),
    })

    return res.status(201).json({
      message: 'Appointment created.',
      appointment,
    })
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to create appointment.' })
  }
})

app.get('/api/appointments', async (_req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 }).lean()
    return res.json(appointments)
  } catch (_error) {
    return res.status(500).json({ error: 'Failed to load appointments.' })
  }
})

let isConnecting = false
async function connectWithRetry() {
  if (isConnecting || mongoose.connection.readyState === 1) {
    return
  }

  isConnecting = true
  try {
    await connectDatabase()
    console.log('Database connected.')
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`)
    setTimeout(connectWithRetry, reconnectDelayMs)
  } finally {
    isConnecting = false
  }
}

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
  connectWithRetry()
})
