import { Pool } from 'pg';
import { MongoClient } from 'mongodb';

class ConnectionPoolService {
  private pgPool: Pool;
  private mongoClient: MongoClient;

  constructor(pgConfig: any, mongoConfig: any) {
    this.pgPool = new Pool(pgConfig);
    this.mongoClient = new MongoClient(mongoConfig.uri, mongoConfig.options);
  }

  getPostgresPool(): Pool {
    return this.pgPool;
  }

  getMongoClient(): MongoClient {
    return this.mongoClient;
  }
}

export default ConnectionPoolService;