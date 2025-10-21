import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";


if (!DB_URI) {
    throw new Error('please define the MONGODB_URI environment variable inside .env.<development/production>.local')
}



const connectToDadabase = async () => {
    try {
        await mongoose.connect(DB_URI)

        console.log(`Connected to Mongodb in ${NODE_ENV} node`)
    } catch (error) {
        console.error('Error connecting to the Database:', error)

        process.exit(1);
    }
}




export default connectToDadabase;