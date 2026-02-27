import express, { Request, Response } from "express";
import pool from "./db";
import dotenv from "dotenv";

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.json("Bill Split Running");
});

// Test Database Connection
app.get("/test-db", async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query("SELECT 1 + 1 AS result");
        res.json({ message: "Database connected successfully", result: rows });
    } catch (error) {
        console.error("Database connection error:", error);
        res.status(500).json({ error: "Database connection failed" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});