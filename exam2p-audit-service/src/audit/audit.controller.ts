import { Controller, Get, Query } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { AuditService } from './audit.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';

@Controller('exam2p-audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  // ============================================
  // ESCUCHAR EVENTOS RABBITMQ CON @EventPattern
  // ============================================

  @EventPattern('exam2p.record.deleted')
  async handleRecordDeleted(@Payload() data: CreateAuditLogDto) {
    console.log('🐰 Evento recibido [exam2p.record.deleted]:', data);
    
    const auditLog: CreateAuditLogDto = {
      exam2p_entity: data.exam2p_entity,
      exam2p_recordId: data.exam2p_recordId,
      exam2p_action: 'DELETE',
      exam2p_user: data.exam2p_user,
      exam2p_detail: data.exam2p_detail || 'Registro eliminado via RabbitMQ',
    };

    return this.auditService.create(auditLog);
  }

  @EventPattern('exam2p.record.created')
  async handleRecordCreated(@Payload() data: CreateAuditLogDto) {
    console.log('🐰 Evento recibido [exam2p.record.created]:', data);
    
    const auditLog: CreateAuditLogDto = {
      exam2p_entity: data.exam2p_entity,
      exam2p_recordId: data.exam2p_recordId,
      exam2p_action: 'CREATED',
      exam2p_user: data.exam2p_user,
      exam2p_detail: data.exam2p_detail || 'Registro creado via RabbitMQ',
    };

    return this.auditService.create(auditLog);
  }

  @EventPattern('exam2p.record.updated')
  async handleRecordUpdated(@Payload() data: CreateAuditLogDto) {
    console.log('🐰 Evento recibido [exam2p.record.updated]:', data);
    
    const auditLog: CreateAuditLogDto = {
      exam2p_entity: data.exam2p_entity,
      exam2p_recordId: data.exam2p_recordId,
      exam2p_action: 'UPDATE',
      exam2p_user: data.exam2p_user,
      exam2p_detail: data.exam2p_detail || 'Registro actualizado via RabbitMQ',
    };

    return this.auditService.create(auditLog);
  }

  // ============================================
  // ENDPOINT REST: GET /exam2p-audit
  // ============================================

  @Get()
  async findAll(
    @Query('entity') entity?: string,
    @Query('action') action?: string,
  ) {
    console.log('📡 GET /exam2p-audit - Consultando registros de auditoría');
    
    if (entity) {
      return this.auditService.findByEntity(entity);
    }
    
    if (action) {
      return this.auditService.findByAction(action);
    }
    
    return this.auditService.findAll();
  }
}
