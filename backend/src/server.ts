
import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "InsightPilot API is running",
    timestamp: new Date().toISOString(),
  });
});

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    name: "InsightPilot API",
    version: "1.0.0",
    status: "running",
  });
});

app.listen(PORT, () => {
  console.log(`InsightPilot API running on port ${PORT}`);
});

export default app;
