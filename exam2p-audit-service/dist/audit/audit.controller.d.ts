import { AuditService } from './audit.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    handleRecordDeleted(data: CreateAuditLogDto): Promise<import("./entities/exam2p-audit-log.entity").Exam2PAuditLog>;
    handleRecordCreated(data: CreateAuditLogDto): Promise<import("./entities/exam2p-audit-log.entity").Exam2PAuditLog>;
    handleRecordUpdated(data: CreateAuditLogDto): Promise<import("./entities/exam2p-audit-log.entity").Exam2PAuditLog>;
    findAll(entity?: string, action?: string): Promise<import("./entities/exam2p-audit-log.entity").Exam2PAuditLog[]>;
}
