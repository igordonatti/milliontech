export const authConfig = {
  jwtSecret: process.env.JWT_SECRET || "supersecret",
  tokenExpiresInSeconds: 60 * 60, // 1 hour
  fixedUsername: "admin",
  fixedPassword: "admin",
};

