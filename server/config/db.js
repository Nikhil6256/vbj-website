import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000, // Fail fast if MongoDB is not reachable
        });
        console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`❌ MongoDB connection error: ${err.message}`);
        console.error(`\n💡 Tip: Make sure MongoDB is running locally, or update MONGO_URI in .env`);
        console.error(`   For MongoDB Atlas: mongodb+srv://<user>:<pass>@cluster.mongodb.net/vbj-building-chemicals\n`);
        // Don't exit — let the server still run so we can debug
    }
};

export default connectDB;
