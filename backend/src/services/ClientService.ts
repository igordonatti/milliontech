import { AppDataSource } from "../data-source";
import { Client } from "../entities/Client";

export class ClientService {
  private static repo = AppDataSource.getRepository(Client);

  static async list() {
    return this.repo.find();
  }

  static async create(
    data: Pick<Client, "name" | "email" | "phone" | "address">
  ) {
    const client = await this.repo.findOneBy({ email: data.email });
    if (client)
      return {
        success: false,
        message: "Client already exists",
      };

    const newClient = this.repo.create(data);
    const savedClient = await this.repo.save(newClient);
    return {
      success: true,
      data: savedClient,
    };
  }

  static async getById(id: string) {
    return this.repo.findOneBy({ id });
  }

  static async update(
    id: string,
    data: Partial<Pick<Client, "name" | "email" | "phone" | "address">>
  ) {
    const client = await this.getById(id);
    if (!client) return null;

    Object.assign(client, data);
    return this.repo.save(client);
  }

  static async delete(id: string) {
    const client = await this.getById(id);
    if (!client) return null;
    await this.repo.remove(client);
    return client;
  }
}
