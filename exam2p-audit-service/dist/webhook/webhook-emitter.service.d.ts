import { Exam2PAuditLog } from '../audit/entities/exam2p-audit-log.entity';
export declare class WebhookEmitterService {
    private readonly logger;
    private readonly n8nWebhookUrl;
    emitDeletionWebhook(auditLog: Exam2PAuditLog): Promise<void>;
}
