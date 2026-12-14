import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { corsMiddleware } from "../config/cors.js";
import { logger } from "../shared/logger/logger.js";
import { registerRoutes } from "./routes.js";

export async function createApp() {
    
    const app = express();

  // Security middleware
    app.use(helmet());

     // Request logging
//   app.use(pinoHttp({ logger }));

  // CORS
  app.use(corsMiddleware);

    // Request parsing
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  // API routes
  registerRoutes(app);

  return app;

}