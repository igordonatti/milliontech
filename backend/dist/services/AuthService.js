"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../config/auth");
class AuthService {
    static async login({ username, password }) {
        if (username !== auth_1.authConfig.fixedUsername ||
            password !== auth_1.authConfig.fixedPassword) {
            return null;
        }
        const token = jsonwebtoken_1.default.sign({ sub: username }, auth_1.authConfig.jwtSecret, { expiresIn: auth_1.authConfig.tokenExpiresInSeconds });
        return token;
    }
}
exports.AuthService = AuthService;
