import express from "express";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import helmet from "helmet";

const app = express();

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

app.get("/health-check", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running",
  });
});

app.use(globalErrorHandler);

export default app;
