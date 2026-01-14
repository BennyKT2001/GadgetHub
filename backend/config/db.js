import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGOOSE_URI);
        console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
    } catch (error) {
        console.log(`❌ MongoDB connection error: ${error.message}`);
        process.exit(1); //! Exit process with failure, meaning if DB connection fails, the app won't start...
    }};

export default connectDB;