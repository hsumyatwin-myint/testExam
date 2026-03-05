import mongoose from 'mongoose'

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI
  const databaseName = process.env.MONGODB_DB_NAME || 'test'

  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing. Add it to your .env file.')
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  await mongoose.connect(mongoUri, { dbName: databaseName })
  return mongoose.connection
}
