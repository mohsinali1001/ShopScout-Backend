
import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.port, () => {
  console.log(`ShopScout backend running on port ${env.port}`);
  console.log(`Environment: ${env.nodeEnv}`);
  console.log(`Health: http://localhost:${env.port}/api/health`);
});

const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log("Server closed successfully");
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
