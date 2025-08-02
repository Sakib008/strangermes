import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection : ConnectionObject = {};

async function dbConnect():Promise<void>{
    if(connection.isConnected){
        console.log("Already connected to db")
        return;
    }
    try {
        const db = await mongoose.connect(process.env.MONGO_URI || '',{})
        console.log("Database comming what ? ",db)
        connection.isConnected = db.connections[0].readyState
        console.log("DB connected Successfully ")
    } catch (error) {
        console.error("Database connection failed", error)
        process.exit(1)
    }
}

export default dbConnect;