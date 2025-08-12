import { User, Tool, Connection, Log } from './models';

export interface UserRepository {
  createUser(user: User): Promise<User>;
  getUserById(id: string): Promise<User | null>;
  updateUser(user: User): Promise<User>;
  deleteUser(id: string): Promise<void>;
}

export interface ToolRepository {
  createTool(tool: Tool): Promise<Tool>;
  getToolById(id: string): Promise<Tool | null>;
  updateTool(tool: Tool): Promise<Tool>;
  deleteTool(id: string): Promise<void>;
}

export interface ConnectionRepository {
  createConnection(connection: Connection): Promise<Connection>;
  getConnectionById(id: string): Promise<Connection | null>;
  updateConnection(connection: Connection): Promise<Connection>;
  deleteConnection(id: string): Promise<void>;
}

export interface LogRepository {
  createLog(log: Log): Promise<Log>;
  getLogs(): Promise<Log[]>;
}