"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var WebhookEmitterService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookEmitterService = void 0;
const common_1 = require("@nestjs/common");
let WebhookEmitterService = WebhookEmitterService_1 = class WebhookEmitterService {
    constructor() {
        this.logger = new common_1.Logger(WebhookEmitterService_1.name);
        this.n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || 'http://localhost:5679/webhook-test/exam2p-audit-deletion';
    }
    async emitDeletionWebhook(auditLog) {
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
            }
            else {
                this.logger.warn(`⚠️ Webhook respondió con status: ${response.status}`);
            }
        }
        catch (error) {
            this.logger.error(`❌ Error enviando webhook a n8n: ${error.message}`);
        }
    }
};
exports.WebhookEmitterService = WebhookEmitterService;
exports.WebhookEmitterService = WebhookEmitterService = WebhookEmitterService_1 = __decorate([
    (0, common_1.Injectable)()
], WebhookEmitterService);
//# sourceMappingURL=webhook-emitter.service.js.map