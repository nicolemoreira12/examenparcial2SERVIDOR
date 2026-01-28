import { Injectable, Logger } from '@nestjs/common';
import { Exam2PAuditLog } from '../audit/entities/exam2p-audit-log.entity';

@Injectable()
export class WebhookEmitterService {
  private readonly logger = new Logger(WebhookEmitterService.name);
  
  // URL del webhook de n8n - se configura cuando creas el workflow en n8n
  private readonly n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || 'http://localhost:5679/webhook-test/exam2p-audit-deletion';

  async emitDeletionWebhook(auditLog: Exam2PAuditLog): Promise<void> {
    // Solo emitir si la acción es DELETE
    if (auditLog.exam2p_action !== 'DELETE') {
      return;
    }

    const payload = {
      event: 'exam2p.audit-deletion',
      timestamp: new Date().toISOString(),
      data: {
        logId: auditLog.logId,
        entity: auditLog.exam2p_entity,
        recordId: auditLog.exam2p_recordId,
        action: auditLog.exam2p_action,
        user: auditLog.exam2p_user,
        detail: auditLog.exam2p_detail,
        originalTimestamp: auditLog.exam2p_timestamp,
      },
    };

    this.logger.log(`🔔 Emitiendo webhook exam2p.audit-deletion`);
    this.logger.log(`📤 Payload: ${JSON.stringify(payload)}`);

    try {
      const response = await fetch(this.n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        this.logger.log(`✅ Webhook enviado exitosamente a n8n`);
      } else {
        this.logger.warn(`⚠️ Webhook respondió con status: ${response.status}`);
      }
    } catch (error) {
      this.logger.error(`❌ Error enviando webhook a n8n: ${error.message}`);
      // No lanzamos error para no afectar el flujo principal
    }
  }
}
