import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { CacheService } from "./services/CacheService";

const AppDataSource = new DataSource({
    ...require('../ormconfig.json'),
    entities: [User],
});

const cache = new CacheService();

async function main() {
    await AppDataSource.initialize();
    await cache.connect();
    await cache.set("boot", new Date().toISOString(), 300);
    console.log('Application started');
}

main().catch(console.error);
