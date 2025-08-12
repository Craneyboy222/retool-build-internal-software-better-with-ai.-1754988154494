/* Constants configuration */
export const APP_NAME = 'EnterpriseToolBuilder';
export const VERSION = '1.0.0';
export const SUPPORTED_DATABASES = ['PostgreSQL', 'MongoDB'];
export const API_BASE_PATH = '/api';
export const MAX_USERS_PER_TIER = {
  'basic': 10,
  'premium': 100,
  'enterprise': 1000
};
export const AI_INTEGRATION_LEVELS = ['basic', 'advanced', 'enterprise'];
export const SUPPORTED_AI_MODELS = ['GPT-3', 'GPT-4'];
export const LOG_LEVELS = {
  'error': 'error',
  'warn': 'warn',
  'info': 'info',
  'debug': 'debug'
};
export const DEFAULT_LOG_LEVEL = LOG_LEVELS.info;