"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authConfig = void 0;
exports.authConfig = {
    jwtSecret: process.env.JWT_SECRET || "supersecret",
    tokenExpiresInSeconds: 60 * 60, // 1 hour
    fixedUsername: "admin",
    fixedPassword: "admin",
};
