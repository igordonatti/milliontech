import jwt from "jsonwebtoken";
import { authConfig } from "../config/auth";

type LoginPayload = {
  username: string;
  password: string;
};

export class AuthService {
  static async login({ username, password }: LoginPayload) {
    if (
      username !== authConfig.fixedUsername ||
      password !== authConfig.fixedPassword
    ) {
      return null;
    }

    const token = jwt.sign(
      { sub: username },
      authConfig.jwtSecret,
      { expiresIn: authConfig.tokenExpiresInSeconds }
    );

    return token;
  }
}

