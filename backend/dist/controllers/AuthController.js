"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const AuthService_1 = require("../services/AuthService");
const response_1 = require("../utils/response");
class AuthController {
    static async login(req, res) {
        try {
            const body = (req.body || {});
            const { username, password } = body;
            if (!username || !password) {
                return (0, response_1.badRequest)(res, "username and password are required");
            }
            const token = await AuthService_1.AuthService.login({ username, password });
            if (!token) {
                return (0, response_1.badRequest)(res, "Invalid credentials");
            }
            return (0, response_1.json)(res, 200, { token });
        }
        catch (err) {
            console.error("Login error:", err);
            return (0, response_1.internalError)(res);
        }
    }
    static me(req, res) {
        const user = req.user;
        return (0, response_1.json)(res, 200, { user });
    }
}
exports.AuthController = AuthController;
