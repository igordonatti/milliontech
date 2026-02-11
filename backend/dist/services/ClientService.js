"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientService = void 0;
const data_source_1 = require("../data-source");
const Client_1 = require("../entities/Client");
class ClientService {
    static async list() {
        return this.repo.find();
    }
    static async create(data) {
        const client = this.repo.create(data);
        return this.repo.save(client);
    }
    static async getById(id) {
        return this.repo.findOneBy({ id });
    }
    static async update(id, data) {
        const client = await this.getById(id);
        if (!client)
            return null;
        Object.assign(client, data);
        return this.repo.save(client);
    }
    static async delete(id) {
        const client = await this.getById(id);
        if (!client)
            return null;
        await this.repo.remove(client);
        return client;
    }
}
exports.ClientService = ClientService;
ClientService.repo = data_source_1.AppDataSource.getRepository(Client_1.Client);
