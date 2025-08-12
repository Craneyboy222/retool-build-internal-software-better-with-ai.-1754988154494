/* TypeScript types */
export type UserRole = 'admin' | 'editor' | 'viewer';
export type DatabaseType = 'SQL' | 'NoSQL';
export type ApiEndpoint = '/api/users' | '/api/tools' | '/api/connections' | '/api/logs';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface ToolConfiguration {
  id: string;
  name: string;
  config: object;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConnectionSettings {
  id: string;
  type: DatabaseType;
  details: object;
  createdAt: Date;
  updatedAt: Date;
}
