import express from "express";
import { v4 as uuidv4 } from "uuid";
import { saveSnippet, getSnippet } from "../storage.js";

const codeRoute = express.Router();

codeRoute.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

codeRoute.post("/api/snippets", async (req, res) => {
  const { code, language, theme } = req.body || {};

  if (typeof code !== "string" || !code.trim()) {
    return res.status(400).json({ error: "code is required" });
  }

  const id = uuidv4().split("-")[0]; // short, shareable id
  const saved = await saveSnippet(id, { code, language, theme });

  res.status(201).json(saved);
});

// GET /api/snippets/:id — retrieve a snippet by id
codeRoute.get("/api/snippets/:id", async (req, res) => {
  const snippet = await getSnippet(req.params.id);

  if (!snippet) {
    return res.status(404).json({ error: "Snippet not found" });
  }

  res.json(snippet);
});


export default codeRoute;