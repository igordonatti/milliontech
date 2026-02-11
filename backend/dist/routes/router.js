"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = router;
const body_1 = require("../utils/body");
const response_1 = require("../utils/response");
const AuthController_1 = require("../controllers/AuthController");
const ClientController_1 = require("../controllers/ClientController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const routes = [];
function addRoute(method, pathPattern, handler, options) {
    const keys = [];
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
addRoute("POST", "/login", AuthController_1.AuthController.login);
addRoute("GET", "/health", (_req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ status: "ok" }));
});
// Protected client routes
addRoute("GET", "/clients", ClientController_1.ClientController.list, { protected: true });
addRoute("POST", "/clients", ClientController_1.ClientController.create, { protected: true });
addRoute("GET", "/clients/:id", ClientController_1.ClientController.getById, { protected: true });
addRoute("PUT", "/clients/:id", ClientController_1.ClientController.update, { protected: true });
addRoute("DELETE", "/clients/:id", ClientController_1.ClientController.delete, { protected: true });
async function router(req, res) {
    const method = (req.method || "GET").toUpperCase();
    const url = req.url || "/";
    const match = routes.find((route) => route.method === method && route.pathRegex.test(url));
    if (!match) {
        return (0, response_1.notFound)(res);
    }
    // Extract params
    const matchResult = url.match(match.pathRegex);
    if (matchResult) {
        const values = matchResult.slice(1);
        req.params = {};
        match.keys.forEach((key, index) => {
            req.params[key] = values[index];
        });
    }
    // Parse body for JSON requests
    if (["POST", "PUT", "PATCH"].includes(method)) {
        const contentType = req.headers["content-type"] || "";
        if (contentType.includes("application/json")) {
            try {
                req.body = await (0, body_1.parseJsonBody)(req);
            }
            catch {
                return (0, response_1.badRequest)(res, "Invalid JSON body");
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
        return (0, authMiddleware_1.authMiddleware)(req, res, executeHandler);
    }
    return executeHandler();
}
