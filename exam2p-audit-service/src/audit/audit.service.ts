import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam2PAuditLog } from './entities/exam2p-audit-log.entity';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { WebhookEmitterService } from '../webhook/webhook-emitter.service';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(Exam2PAuditLog)
    private readonly auditRepository: Repository<Exam2PAuditLog>,
    private readonly webhookEmitter: WebhookEmitterService,
  ) {}

  async create(createAuditLogDto: CreateAuditLogDto): Promise<Exam2PAuditLog> {
    const auditLog = this.auditRepository.create({
      ...createAuditLogDto,
      exam2p_timestamp: new Date(),
    });
    
    const savedLog = await this.auditRepository.save(auditLog);
    console.log('📝 Registro de auditoría guardado:', savedLog);

    // Emitir webhook si es DELETE
    if (savedLog.exam2p_action === 'DELETE') {
      await this.webhookEmitter.emitDeletionWebhook(savedLog);
    }

    return savedLog;
  }

  async findAll(): Promise<Exam2PAuditLog[]> {
    return this.auditRepository.find({
      order: { exam2p_timestamp: 'DESC' },
    });
  }

  async findByEntity(entity: string): Promise<Exam2PAuditLog[]> {
    return this.auditRepository.find({
      where: { exam2p_entity: entity },
      order: { exam2p_timestamp: 'DESC' },
    });
  }

  async findByAction(action: string): Promise<Exam2PAuditLog[]> {
    return this.auditRepository.find({
      where: { exam2p_action: action },
      order: { exam2p_timestamp: 'DESC' },
    });
  }

  async findOne(logId: number): Promise<Exam2PAuditLog> {
    return this.auditRepository.findOne({ where: { logId } });
  }
}
