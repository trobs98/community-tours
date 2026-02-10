import express from "express";

const app = express();
const PORT = 3000;

// Example route
app.get("/health", (_req, res) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});