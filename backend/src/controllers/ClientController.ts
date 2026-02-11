import type { HttpRequest } from "../types/http";
import type { HttpResponse } from "../types/http";
import { badRequest, internalError, json, notFound } from "../utils/response";
import { ClientService } from "../services/ClientService";

export class ClientController {
  static async list(_req: HttpRequest, res: HttpResponse) {
    try {
      const clients = await ClientService.list();
      return json(res, 200, clients);
    } catch (err) {
      console.error("List clients error:", err);
      return internalError(res);
    }
  }

  static async create(req: HttpRequest, res: HttpResponse) {
    try {
      const body = (req.body || {}) as {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
      };

      if (!body.name || !body.email) {
        return badRequest(res, "name and email are required");
      }

      const client = await ClientService.create({
        name: body.name,
        email: body.email,
        phone: body.phone,
        address: body.address,
      });

      if (!client.success) return badRequest(res, client.message);

      return json(res, 201, client);
    } catch (err) {
      console.error("Create client error:", err);
      return internalError(res);
    }
  }

  static async getById(req: HttpRequest, res: HttpResponse) {
    try {
      const id = req.params?.id;
      if (!id) return badRequest(res, "id param is required");

      const client = await ClientService.getById(id);
      if (!client) return notFound(res);

      return json(res, 200, client);
    } catch (err) {
      console.error("Get client error:", err);
      return internalError(res);
    }
  }

  static async update(req: HttpRequest, res: HttpResponse) {
    try {
      const id = req.params?.id;
      if (!id) return badRequest(res, "id param is required");

      const body = (req.body || {}) as {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
      };

      const updated = await ClientService.update(id, body);
      if (!updated) return notFound(res);

      return json(res, 200, updated);
    } catch (err) {
      console.error("Update client error:", err);
      return internalError(res);
    }
  }

  static async delete(req: HttpRequest, res: HttpResponse) {
    try {
      const id = req.params?.id;
      if (!id) return badRequest(res, "id param is required");

      const deleted = await ClientService.delete(id);
      if (!deleted) return notFound(res);

      return json(res, 204, null);
    } catch (err) {
      console.error("Delete client error:", err);
      return internalError(res);
    }
  }
}
