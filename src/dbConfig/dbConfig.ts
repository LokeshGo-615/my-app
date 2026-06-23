import mongoose from 'mongoose';

// ✅ Create a cached connection variable
let isConnected = false;

export async function connect() {
    // ✅ If already connected, don't connect again
    if (isConnected) {
        console.log("📌 Using existing database connection");
        return;
    }

    try {
        console.log("🔵 Creating new database connection...");
        await mongoose.connect(process.env.MONGO_URI!);
        isConnected = true;
        
        const connection = mongoose.connection;
        
        connection.on("connected", () => {
            console.log("✅ MongoDB connected successfully!");
        });

        connection.on("error", (err) => {
            console.log("❌ MongoDB connection error:", err);
            isConnected = false;
            process.exit();
        });

        connection.on("disconnected", () => {
            console.log("⚠️ MongoDB disconnected");
            isConnected = false;
        });

    } catch (error) {
        console.log("❌ Something went wrong!");
        console.log(error);
        isConnected = false;
    }
}