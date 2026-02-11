"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../config/auth");
const response_1 = require("../utils/response");
function authMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return (0, response_1.unauthorized)(res, "Missing token");
    }
    const token = authHeader.substring("Bearer ".length);
    try {
        const decoded = jsonwebtoken_1.default.verify(token, auth_1.authConfig.jwtSecret);
        req.user = { username: decoded.sub };
        next();
    }
    catch (err) {
        return (0, response_1.unauthorized)(res, "Invalid or expired token");
    }
}
