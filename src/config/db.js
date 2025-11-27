import { config } from "dotenv";
import { connect } from "mongoose";
config()
export async function connectDB() {
    try {
        await connect(String(process.env.MONGO_URI))
        console.log('Database connected');
        
    } catch (error) {
        console.log(`Error on connecting database:${error}`);
        
    }
}