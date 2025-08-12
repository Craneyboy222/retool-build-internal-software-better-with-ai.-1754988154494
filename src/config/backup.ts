/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Number of days backups are retained
  backupLocation: 's3://enterprise-app-backups',
  encryption: true,
  notificationEmail: 'admin@enterpriseapp.com',
  maxRetries: 3
};