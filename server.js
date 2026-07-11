import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
import { saveSnippet, getSnippet } from "./storage.js";
import codeRoute from "./route/codeRoute.js";
import { connectToMongoDB } from "./db.js";

dotenv.config();
connectToMongoDB();

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CLIENT_ORIGIN.split(",").map((s) => s.trim()) }));
// app.use(cors({
//     origin: 'http://localhost:5173',
//     credentials: true,
//     methods: ["GET", "POST", "DELETE", "PUT", "PATCH"]
// }))
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.send("First Host");
});
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use(codeRoute);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`NoteCode API listening on port ${PORT}`);
});
