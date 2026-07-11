import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_DB_CONNECTION_URL = process.env.MONGODB_URL

export function connectToMongoDB() {
    mongoose.connect(MONGO_DB_CONNECTION_URL)

    mongoose.connection.on('connected', () => {
        console.log('Connected to MongoDB successfully')
    })
    mongoose.connection.on('error', (err) => {
        console.log(err)
        console.log('Connection error')
    })
}

