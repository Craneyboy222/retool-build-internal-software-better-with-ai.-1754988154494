export interface AuditLogEntry {
  event: string;
  details: Record<string, any>;
  timestamp: Date;
}