import type { SandboxConfig } from "./types/index.js";

export const config = {
  port: parseInt(process.env.PORT || "4000", 10),
  host: process.env.HOST || "0.0.0.0",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  sandbox: {
    memoryLimit: process.env.SANDBOX_MEMORY_LIMIT || "512m",
    cpuLimit: process.env.SANDBOX_CPU_LIMIT || "1",
    timeoutMs: parseInt(process.env.SANDBOX_TIMEOUT_MS || "300000", 10),
    networkEnabled: process.env.SANDBOX_NETWORK_ENABLED === "true",
  } satisfies SandboxConfig,
  dockerEnabled: process.env.DOCKER_ENABLED !== "false",
  sandboxImage: process.env.SANDBOX_IMAGE || "ai-crash-test-sandbox:latest",
};
