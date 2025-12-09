import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import masterRoutes from "./routers/masterRoutes.js";
import bookSetRoutes from "./routers/bookSetRoutes.js";

dotenv.config();
await connectDB();

const app = express();
app.use(express.json());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "*",
  credentials: true
}));

app.get("/health", (_, res) => res.json({ ok: true }));

app.use("/api/masters", masterRoutes);
app.use("/api/book-sets", bookSetRoutes);
app.get("/", (_, res) => {
  res.send("API is running...");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
export default app;