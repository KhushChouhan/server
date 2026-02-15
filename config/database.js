const mongoose = require('mongoose')
require('dotenv').config()

const dbConnect = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      retryWrites: true,
      w: 'majority',
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      console.log('Database connected successfully')
    })
    .catch((err) => {
      console.log("ENV CHECK:", process.env.MONGO_URI);

      console.log('Database connection failed:')
      console.error(err.message)
      process.exit(1)
    })
}

module.exports = dbConnect
