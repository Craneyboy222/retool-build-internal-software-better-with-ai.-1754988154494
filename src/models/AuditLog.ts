import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.auditLogs)
  user: User;

  @Column('text')
  action: string;

  @Column('text')
  details: string;

  @CreateDateColumn()
  createdAt: Date;
}
