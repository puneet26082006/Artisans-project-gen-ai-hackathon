import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "Backend is running on Cloud Run!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
