import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"

dotenv.config();
const app = express();

connectDB();

app.use(express.json());

app.use("/users", userRoutes);

app.listen(process.env.PORT, () => {
    console.log("Server is running on http://127.0.0.1:3000");
});