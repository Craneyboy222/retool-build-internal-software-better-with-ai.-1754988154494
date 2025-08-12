export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tool {
  id: string;
  name: string;
  configuration: object;
  createdAt: Date;
  updatedAt: Date;
}

export interface Connection {
  id: string;
  type: 'SQL' | 'NoSQL';
  settings: object;
  createdAt: Date;
  updatedAt: Date;
}

export interface Log {
  id: string;
  message: string;
  level: 'info' | 'warning' | 'error';
  timestamp: Date;
}