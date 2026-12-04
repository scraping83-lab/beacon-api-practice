import { createServer } from "node:http";
import { health, summarize } from "./lib.mjs";

export function createApp() {
  return createServer((request, response) => {
    if (request.url === "/health") {
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify(health()));
      return;
    }
    if (request.url === "/summary" && request.method === "POST") {
      let body = "";
      request.on("data", (chunk) => (body += chunk));
      request.on("end", () => {
        try {
          const payload = JSON.parse(body || "[]");
          response.writeHead(200, { "content-type": "application/json" });
          response.end(JSON.stringify(summarize(payload)));
        } catch (error) {
          response.writeHead(400, { "content-type": "application/json" });
          response.end(JSON.stringify({ error: error.message }));
        }
      });
      return;
    }
    response.writeHead(404);
    response.end();
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createApp().listen(Number(process.env.PORT || 3000), () => {
    console.log("beacon-api listening");
  });
}
