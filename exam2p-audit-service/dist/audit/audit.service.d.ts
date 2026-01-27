import { Repository } from 'typeorm';
import { Exam2PAuditLog } from './entities/exam2p-audit-log.entity';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { WebhookEmitterService } from '../webhook/webhook-emitter.service';
export declare class AuditService {
    private readonly auditRepository;
    private readonly webhookEmitter;
    constructor(auditRepository: Repository<Exam2PAuditLog>, webhookEmitter: WebhookEmitterService);
    create(createAuditLogDto: CreateAuditLogDto): Promise<Exam2PAuditLog>;
    findAll(): Promise<Exam2PAuditLog[]>;
    findByEntity(entity: string): Promise<Exam2PAuditLog[]>;
    findByAction(action: string): Promise<Exam2PAuditLog[]>;
    findOne(logId: number): Promise<Exam2PAuditLog>;
}
