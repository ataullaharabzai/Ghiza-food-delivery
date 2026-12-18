const mongoose = require('mongoose')


const connectDB = async () => {
    try {
        const dbConnection = await mongoose.connect(process.env.MONGODB_URI)
        console.log('Database connected ✅')
        // console.log(`DB Host: ${dbConnection.connection.host}`)
    } catch (error) {
        console.log('MongoDB not connected ❌', error.message)
        process.exit(1)
    }
}

module.exports = connectDB