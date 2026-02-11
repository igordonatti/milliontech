import jwt from "jsonwebtoken";
import { authConfig } from "../config/auth";
import type { HttpRequest } from "../types/http";
import type { HttpResponse } from "../types/http";
import { unauthorized } from "../utils/response";

export function authMiddleware(
  req: HttpRequest,
  res: HttpResponse,
  next: () => void
) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return unauthorized(res, "Missing token");
  }

  const token = authHeader.substring("Bearer ".length);

  try {
    const decoded = jwt.verify(token, authConfig.jwtSecret) as { sub: string };
    req.user = { username: decoded.sub };
    next();
  } catch (err) {
    return unauthorized(res, "Invalid or expired token");
  }
}

