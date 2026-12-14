
import type { Server } from "node:http";

import { bootstrap } from "./bootstrap.js";
import { logger } from "../shared/logger/logger.js";

let server: Server;

async function startServer() {
  try {
    server = await bootstrap();
  } catch (error) {
    logger.fatal({ err: error }, "Failed to start server");
    process.exit(1);
  }
}

async function shutdown(signal: string) {
  logger.info(`${signal} received. Shutting down server...`);

  if (!server) {
    process.exit(0);
  }

  server.close((error) => {
    if (error) {
      logger.error({ err: error }, "Server shutdown failed");
      process.exitCode = 1;
      return;
    }

    logger.info("HTTP server closed successfully");
    process.exitCode = 0;
  });
}

process.once("SIGTERM", () => void shutdown("SIGTERM"));
process.once("SIGINT", () => void shutdown("SIGINT"));

void startServer();
