import type WebSocket from "ws";
import type { WsMessage } from "../types/index.js";

class WebSocketHub {
  private subscriptions = new Map<string, Set<WebSocket>>();

  subscribe(runId: string, ws: WebSocket): void {
    if (!this.subscriptions.has(runId)) {
      this.subscriptions.set(runId, new Set());
    }
    this.subscriptions.get(runId)!.add(ws);

    ws.on("close", () => {
      this.subscriptions.get(runId)?.delete(ws);
    });
  }

  broadcast(runId: string, message: WsMessage): void {
    const clients = this.subscriptions.get(runId);
    if (!clients) return;

    const payload = JSON.stringify(message);
    for (const client of clients) {
      if (client.readyState === 1) {
        client.send(payload);
      }
    }
  }
}

export const wsHub = new WebSocketHub();
