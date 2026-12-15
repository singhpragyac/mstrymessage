import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number
}

const connection: ConnectionObject = {}

async function dbConncet(): Promise<void> {
    if(connection.isConnected) {
        console.log("Already connected to database");
        return
    }

    try{
        const db = await mongoose.connect(process.env.MONGO_URL || "", {});
        connection.isConnected = db.connections[0].readyState
        console.log("DB connected successfuly")
    } catch(error) {
        console.log("Database connection failed", error)
        process.exit(1)
    }
}


export default dbConncet;