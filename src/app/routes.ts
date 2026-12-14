
import { Router, type Express } from "express";
import healthRoutes from "../modules/health/health.routes.js";

export function registerRoutes(app: Express) {
  const router = Router();

  router.use("/health", healthRoutes);

  app.use("/api/v1", router);
}
