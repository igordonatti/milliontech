import type { HttpRequest } from "../types/http";
import type { HttpResponse } from "../types/http";
import { parseJsonBody } from "../utils/body";
import { notFound, badRequest } from "../utils/response";
import { AuthController } from "../controllers/AuthController";
import { ClientController } from "../controllers/ClientController";
import { authMiddleware } from "../middlewares/authMiddleware";

type RouteHandler = (req: HttpRequest, res: HttpResponse) => void | Promise<void>;

type RouteDefinition = {
  method: string;
  pathRegex: RegExp;
  keys: string[];
  handler: RouteHandler;
  isProtected: boolean;
};

const routes: RouteDefinition[] = [];

function addRoute(
  method: string,
  pathPattern: string,
  handler: RouteHandler,
  options?: { protected?: boolean }
) {
  const keys: string[] = [];
  const regexString = pathPattern
    .split("/")
    .map((segment) => {
      if (segment.startsWith(":")) {
        keys.push(segment.slice(1));
        return "([^/]+)";
      }
      return segment;
    })
    .join("/");

  const pathRegex = new RegExp(`^${regexString}$`);

  routes.push({
    method: method.toUpperCase(),
    pathRegex,
    keys,
    handler,
    isProtected: options?.protected ?? false,
  });
}

// Public routes
addRoute("POST", "/login", AuthController.login);
addRoute("GET", "/health", (_req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ status: "ok" }));
});

// Protected client routes
addRoute("GET", "/clients", ClientController.list, { protected: true });
addRoute("POST", "/clients", ClientController.create, { protected: true });
addRoute("GET", "/clients/:id", ClientController.getById, { protected: true });
addRoute("PUT", "/clients/:id", ClientController.update, { protected: true });
addRoute("DELETE", "/clients/:id", ClientController.delete, { protected: true });

export async function router(req: HttpRequest, res: HttpResponse) {
  const method = (req.method || "GET").toUpperCase();
  const url = req.url || "/";

  const match = routes.find(
    (route) => route.method === method && route.pathRegex.test(url)
  );

  if (!match) {
    return notFound(res);
  }

  // Extract params
  const matchResult = url.match(match.pathRegex);
  if (matchResult) {
    const values = matchResult.slice(1);
    req.params = {};
    match.keys.forEach((key, index) => {
      req.params![key] = values[index];
    });
  }

  // Parse body for JSON requests
  if (["POST", "PUT", "PATCH"].includes(method)) {
    const contentType = req.headers["content-type"] || "";
    if (contentType.includes("application/json")) {
      try {
        req.body = await parseJsonBody(req);
      } catch {
        return badRequest(res, "Invalid JSON body");
      }
    }
  }

  const executeHandler = () => {
    Promise.resolve(match.handler(req, res)).catch((err) => {
      console.error("Route handler error:", err);
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Internal server error" }));
    });
  };

  if (match.isProtected) {
    return authMiddleware(req, res, executeHandler);
  }

  return executeHandler();
}

