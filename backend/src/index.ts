import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { WebSocketServer } from "ws";
import { config } from "./config.js";
import { crashTestRouter } from "./routes/crash-test.js";
import { sessionsRouter } from "./routes/sessions.js";
import { wsHub } from "./websocket/hub.js";

const app = express();
const server = createServer(app);

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

app.use("/api", crashTestRouter);
app.use("/api", sessionsRouter);

const wss = new WebSocketServer({ server, path: "/ws" });

wss.on("connection", (ws, req) => {
  const url = new URL(req.url || "", `http://${config.host}`);
  const runId = url.searchParams.get("runId");

  if (!runId) {
    ws.close(1008, "runId query parameter required");
    return;
  }

  wsHub.subscribe(runId, ws);
  ws.send(JSON.stringify({ type: "connected", runId }));
});

server.listen(config.port, config.host, () => {
  console.log(`
╔══════════════════════════════════════════╗
║     AI AGENT CRASH TEST — API SERVER     ║
╠══════════════════════════════════════════╣
║  HTTP:  http://localhost:${config.port}/api
║  WS:    ws://localhost:${config.port}/ws?runId=<id>
║  Author: Shubhransh Gupta
╚══════════════════════════════════════════╝
  `);
});
