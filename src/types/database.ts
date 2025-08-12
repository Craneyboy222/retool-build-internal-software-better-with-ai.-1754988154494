export type PgConfig = {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
};

export type MongoConfig = {
  uri: string;
  dbName: string;
};