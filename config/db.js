import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb connected");
        
    } catch (error) {
        console.log("Error", error);
    }
}

export default connectDB;

