import { AuditLog } from '../models/auditLog';

export class AuditService {
  static log(event: string, details: Record<string, any>): void {
    const logEntry = new AuditLog({ event, details, timestamp: new Date() });
    logEntry.save();
  }
}