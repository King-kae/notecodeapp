import mongoose from "mongoose";

const SnippetSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    code: { type: String, required: true },
    language: { type: String, required: true },
    theme: { type: String, required: true },
  },
  { timestamps: true },
);

const SnippetModel = mongoose.model("Snippet", SnippetSchema);

export async function saveSnippet(id, snippet) {
  const newSnippet = new SnippetModel({
    id,
    code: snippet.code ?? "",
    language: snippet.language ?? "htmlmixed",
    theme: snippet.theme ?? "dracula",
    createdAt: new Date().toISOString(),
  });
  await newSnippet.save();
  return newSnippet;
}

export async function getSnippet(id) {
  return await SnippetModel.findOne({ id });
}
