import type { HttpResponse } from "../types/http";

export function json(res: HttpResponse, statusCode: number, data: unknown) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

export function notFound(res: HttpResponse) {
  json(res, 404, { error: "Not found" });
}

export function badRequest(res: HttpResponse, message = "Bad request") {
  json(res, 400, { error: message });
}

export function unauthorized(res: HttpResponse, message = "Unauthorized") {
  json(res, 401, { error: message });
}

export function internalError(res: HttpResponse, message = "Internal server error") {
  json(res, 500, { error: message });
}

