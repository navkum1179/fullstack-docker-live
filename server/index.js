import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5003"],
    credentials: true,
  }),
);
app.use(express.json());
// API Route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Naveen......" + Date.now() });
});

const PORT = "4004";
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
