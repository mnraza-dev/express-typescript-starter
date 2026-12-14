
import type { Server } from "node:http";

import { env } from "../config/env.js";
import { logger } from "../shared/logger/logger.js";
import { createApp } from "./app.js";

export async function bootstrap(): Promise<Server> {
  const app = await createApp();

  const server = app.listen(env.PORT, () => {
    logger.info(
      `Server running on port ${env.PORT} in ${env.NODE_ENV} mode`
    );
  });

  return server;
}
