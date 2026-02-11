import type { IncomingMessage, ServerResponse } from "http";

export type HttpResponse = ServerResponse<IncomingMessage>;

export type AuthUser = {
  username: string;
};

export type HttpRequest = IncomingMessage & {
  body?: unknown;
  params?: Record<string, string>;
  user?: AuthUser;
};

