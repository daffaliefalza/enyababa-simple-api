import express from "express";
import cors from "cors";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());

const menuData = JSON.parse(
  readFileSync(join(__dirname, "data", "menu.json"), "utf-8"),
);

app.get("/api/menus", (req, res) => {
  res.json(menuData);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
