"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
exports.initDataSource = initDataSource;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const Client_1 = require("./entities/Client");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "mydb",
    synchronize: true,
    logging: false,
    entities: [Client_1.Client],
    migrations: [],
    subscribers: [],
});
async function initDataSource() {
    if (!exports.AppDataSource.isInitialized) {
        const maxRetries = 10;
        const retryDelay = 3000; // 3 segundos
        for (let i = 0; i < maxRetries; i++) {
            try {
                await exports.AppDataSource.initialize();
                console.log("📦 TypeORM DataSource inicializado com sucesso.");
                return;
            }
            catch (error) {
                if (i === maxRetries - 1) {
                    throw error;
                }
                console.log(`⏳ Tentativa ${i + 1}/${maxRetries} de conectar ao PostgreSQL...`);
                await new Promise((resolve) => setTimeout(resolve, retryDelay));
            }
        }
    }
}
