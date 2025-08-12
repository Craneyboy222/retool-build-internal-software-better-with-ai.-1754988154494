export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ToolConfig {
  id: string;
  name: string;
  settings: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConnectionSetting {
  id: string;
  type: 'SQL' | 'NoSQL';
  config: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  details: any;
  createdAt: Date;
}