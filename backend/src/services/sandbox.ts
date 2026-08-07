import { exec } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { config } from "../config.js";
import type { SandboxConfig } from "../types/index.js";

const execAsync = promisify(exec);

export interface SandboxSession {
  id: string;
  repoPath: string;
  containerId?: string;
  mode: "docker" | "local";
  createdAt: number;
}

export class SandboxService {
  private sessions = new Map<string, SandboxSession>();
  private dockerAvailable: boolean | null = null;

  async isDockerAvailable(): Promise<boolean> {
    if (this.dockerAvailable !== null) return this.dockerAvailable;
    if (!config.dockerEnabled) {
      this.dockerAvailable = false;
      return false;
    }
    try {
      await execAsync("docker info", { timeout: 5000 });
      this.dockerAvailable = true;
    } catch {
      this.dockerAvailable = false;
    }
    return this.dockerAvailable;
  }

  async createSession(repoUrl?: string): Promise<SandboxSession> {
    const id = randomUUID();
    const basePath = join(process.cwd(), ".sandboxes", id);
    await mkdir(basePath, { recursive: true });

    if (repoUrl) {
      await writeFile(
        join(basePath, "REPO_URL"),
        repoUrl,
        "utf-8"
      );
    }

    const dockerOk = await this.isDockerAvailable();
    let containerId: string | undefined;

    if (dockerOk) {
      try {
        containerId = await this.spawnContainer(id, basePath);
      } catch (err) {
        console.warn("[sandbox] Docker spawn failed, falling back to local mode:", err);
      }
    }

    const session: SandboxSession = {
      id,
      repoPath: basePath,
      containerId,
      mode: containerId ? "docker" : "local",
      createdAt: Date.now(),
    };

    this.sessions.set(id, session);
    return session;
  }

  private async spawnContainer(sessionId: string, repoPath: string): Promise<string> {
    const sandboxConfig: SandboxConfig = config.sandbox;
    const networkFlag = sandboxConfig.networkEnabled ? "" : "--network none";
    const cmd = [
      "docker run -d",
      `--name crash-test-${sessionId.slice(0, 8)}`,
      `--memory ${sandboxConfig.memoryLimit}`,
      `--cpus ${sandboxConfig.cpuLimit}`,
      networkFlag,
      `-v "${repoPath}:/workspace:rw"`,
      config.sandboxImage,
      "sleep infinity",
    ]
      .filter(Boolean)
      .join(" ");

    const { stdout } = await execAsync(cmd, { timeout: 30000 });
    return stdout.trim();
  }

  async execInSandbox(
    sessionId: string,
    command: string
  ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Sandbox session ${sessionId} not found`);

    if (session.mode === "docker" && session.containerId) {
      try {
        const { stdout, stderr } = await execAsync(
          `docker exec ${session.containerId} sh -c ${JSON.stringify(command)}`,
          { timeout: config.sandbox.timeoutMs }
        );
        return { stdout, stderr, exitCode: 0 };
      } catch (err: unknown) {
        const error = err as { stdout?: string; stderr?: string; code?: number };
        return {
          stdout: error.stdout || "",
          stderr: error.stderr || String(err),
          exitCode: error.code || 1,
        };
      }
    }

    // Local stub — simulates command execution
    await delay(300);
    return {
      stdout: `[local-sandbox] Executed: ${command}`,
      stderr: "",
      exitCode: 0,
    };
  }

  async destroySession(sessionId: string): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (!session) return;

    if (session.containerId) {
      try {
        await execAsync(`docker rm -f crash-test-${sessionId.slice(0, 8)}`, { timeout: 10000 });
      } catch {
        // Container may already be gone
      }
    }

    this.sessions.delete(sessionId);
  }

  getSession(sessionId: string): SandboxSession | undefined {
    return this.sessions.get(sessionId);
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const sandboxService = new SandboxService();
