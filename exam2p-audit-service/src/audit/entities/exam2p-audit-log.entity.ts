import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('exam2p_audit_log')
export class Exam2PAuditLog {
  @PrimaryGeneratedColumn()
  logId: number;

  @Column({ type: 'varchar', length: 255 })
  exam2p_entity: string;

  @Column({ type: 'int' })
  exam2p_recordId: number;

  @Column({ type: 'varchar', length: 50 })
  exam2p_action: string; // "CREATED" | "UPDATE" | "DELETE"

  @Column({ type: 'varchar', length: 255 })
  exam2p_user: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  exam2p_timestamp: Date;

  @Column({ type: 'text', nullable: true })
  exam2p_detail: string;
}
