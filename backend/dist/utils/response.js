"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.json = json;
exports.notFound = notFound;
exports.badRequest = badRequest;
exports.unauthorized = unauthorized;
exports.internalError = internalError;
function json(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(data));
}
function notFound(res) {
    json(res, 404, { error: "Not found" });
}
function badRequest(res, message = "Bad request") {
    json(res, 400, { error: message });
}
function unauthorized(res, message = "Unauthorized") {
    json(res, 401, { error: message });
}
function internalError(res, message = "Internal server error") {
    json(res, 500, { error: message });
}
