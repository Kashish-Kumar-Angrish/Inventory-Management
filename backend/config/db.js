import mongoose from "mongoose";

const connectDB =  async () => {

    const conn = process.env.MONGO_URI || "mongodb://localhost:27017/inventory_management";
    if(!conn){
        throw new Error(`MongoDB connection URI is not defined. Please set the MONGO_URI environment variable.`);
    }

    await mongoose.connect(conn);
    console.log("Database connected Successfully");

}

export default connectDB;