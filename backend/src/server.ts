import http from "http";
import * as dotenv from "dotenv";
import { initDataSource } from "./data-source";
import { router } from "./routes/router";
import type { HttpRequest, HttpResponse } from "./types/http";

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
  await initDataSource();

  const server = http.createServer((req, res) => {
    // Basic CORS support to allow frontend requests
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
      res.statusCode = 204;
      res.end();
      return;
    }

    router(req as HttpRequest, res as HttpResponse);
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server HTTP rodando em http://0.0.0.0:${PORT}`);
    console.log(`📡 Acesse localmente em http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Erro ao iniciar a aplicação:", err);
  process.exit(1);
});

