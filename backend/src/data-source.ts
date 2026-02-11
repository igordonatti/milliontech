import "reflect-metadata";
import { DataSource } from "typeorm";
import { Client } from "./entities/Client";
import * as dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "mydb",
  synchronize: true,
  logging: false,
  entities: [Client],
  migrations: [],
  subscribers: [],
});

export async function initDataSource(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    const maxRetries = 10;
    const retryDelay = 3000; // 3 segundos

    for (let i = 0; i < maxRetries; i++) {
      try {
        await AppDataSource.initialize();
        console.log("📦 TypeORM DataSource inicializado com sucesso.");
        return;
      } catch (error) {
        if (i === maxRetries - 1) {
          throw error;
        }
        console.log(
          `⏳ Tentativa ${i + 1}/${maxRetries} de conectar ao PostgreSQL...`
        );
        await new Promise((resolve) => setTimeout(resolve, retryDelay));
      }
    }
  }
}

