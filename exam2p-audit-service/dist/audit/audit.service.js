"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const exam2p_audit_log_entity_1 = require("./entities/exam2p-audit-log.entity");
const webhook_emitter_service_1 = require("../webhook/webhook-emitter.service");
let AuditService = class AuditService {
    constructor(auditRepository, webhookEmitter) {
        this.auditRepository = auditRepository;
        this.webhookEmitter = webhookEmitter;
    }
    async create(createAuditLogDto) {
        const auditLog = this.auditRepository.create({
            ...createAuditLogDto,
            exam2p_timestamp: new Date(),
        });
        const savedLog = await this.auditRepository.save(auditLog);
        console.log('📝 Registro de auditoría guardado:', savedLog);
        if (savedLog.exam2p_action === 'DELETE') {
            await this.webhookEmitter.emitDeletionWebhook(savedLog);
        }
        return savedLog;
    }
    async findAll() {
        return this.auditRepository.find({
            order: { exam2p_timestamp: 'DESC' },
        });
    }
    async findByEntity(entity) {
        return this.auditRepository.find({
            where: { exam2p_entity: entity },
            order: { exam2p_timestamp: 'DESC' },
        });
    }
    async findByAction(action) {
        return this.auditRepository.find({
            where: { exam2p_action: action },
            order: { exam2p_timestamp: 'DESC' },
        });
    }
    async findOne(logId) {
        return this.auditRepository.findOne({ where: { logId } });
    }
};
exports.AuditService = AuditService;
exports.AuditService = AuditService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exam2p_audit_log_entity_1.Exam2PAuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        webhook_emitter_service_1.WebhookEmitterService])
], AuditService);
//# sourceMappingURL=audit.service.js.map