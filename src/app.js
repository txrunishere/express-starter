import express from "express";
import helmet from "helmet";
import { AppResponse } from "./utils/AppResponse.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet());
app.use(express.json());

app.get("/health-check", (_req, res) => {
  return AppResponse(res, 200, { success: true, message: "OK" });
});

app.use(globalErrorHandler);

export default app;
