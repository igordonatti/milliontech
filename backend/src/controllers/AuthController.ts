import type { HttpRequest, AuthUser } from "../types/http";
import type { HttpResponse } from "../types/http";
import { AuthService } from "../services/AuthService";
import { badRequest, internalError, json } from "../utils/response";

type LoginBody = {
  username?: string;
  password?: string;
};

export class AuthController {
  static async login(req: HttpRequest, res: HttpResponse) {
    try {
      const body = (req.body || {}) as LoginBody;
      const { username, password } = body;

      if (!username || !password) {
        return badRequest(res, "username and password are required");
      }

      const token = await AuthService.login({ username, password });
      if (!token) {
        return badRequest(res, "Invalid credentials");
      }

      return json(res, 200, { token });
    } catch (err) {
      console.error("Login error:", err);
      return internalError(res);
    }
  }

  static me(req: HttpRequest, res: HttpResponse) {
    const user = req.user as AuthUser | undefined;
    return json(res, 200, { user });
  }
}

