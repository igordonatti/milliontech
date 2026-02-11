"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientController = void 0;
const response_1 = require("../utils/response");
const ClientService_1 = require("../services/ClientService");
class ClientController {
    static async list(_req, res) {
        try {
            const clients = await ClientService_1.ClientService.list();
            return (0, response_1.json)(res, 200, clients);
        }
        catch (err) {
            console.error("List clients error:", err);
            return (0, response_1.internalError)(res);
        }
    }
    static async create(req, res) {
        try {
            const body = (req.body || {});
            if (!body.name || !body.email) {
                return (0, response_1.badRequest)(res, "name and email are required");
            }
            const client = await ClientService_1.ClientService.create({
                name: body.name,
                email: body.email,
                phone: body.phone,
                address: body.address,
            });
            return (0, response_1.json)(res, 201, client);
        }
        catch (err) {
            console.error("Create client error:", err);
            return (0, response_1.internalError)(res);
        }
    }
    static async getById(req, res) {
        try {
            const id = req.params?.id;
            if (!id)
                return (0, response_1.badRequest)(res, "id param is required");
            const client = await ClientService_1.ClientService.getById(id);
            if (!client)
                return (0, response_1.notFound)(res);
            return (0, response_1.json)(res, 200, client);
        }
        catch (err) {
            console.error("Get client error:", err);
            return (0, response_1.internalError)(res);
        }
    }
    static async update(req, res) {
        try {
            const id = req.params?.id;
            if (!id)
                return (0, response_1.badRequest)(res, "id param is required");
            const body = (req.body || {});
            const updated = await ClientService_1.ClientService.update(id, body);
            if (!updated)
                return (0, response_1.notFound)(res);
            return (0, response_1.json)(res, 200, updated);
        }
        catch (err) {
            console.error("Update client error:", err);
            return (0, response_1.internalError)(res);
        }
    }
    static async delete(req, res) {
        try {
            const id = req.params?.id;
            if (!id)
                return (0, response_1.badRequest)(res, "id param is required");
            const deleted = await ClientService_1.ClientService.delete(id);
            if (!deleted)
                return (0, response_1.notFound)(res);
            return (0, response_1.json)(res, 204, null);
        }
        catch (err) {
            console.error("Delete client error:", err);
            return (0, response_1.internalError)(res);
        }
    }
}
exports.ClientController = ClientController;
