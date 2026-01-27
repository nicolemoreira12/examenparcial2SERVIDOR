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
exports.AuditController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const audit_service_1 = require("./audit.service");
const create_audit_log_dto_1 = require("./dto/create-audit-log.dto");
let AuditController = class AuditController {
    constructor(auditService) {
        this.auditService = auditService;
    }
    async handleRecordDeleted(data) {
        console.log('🐰 Evento recibido [exam2p.record.deleted]:', data);
        const auditLog = {
            exam2p_entity: data.exam2p_entity,
            exam2p_recordId: data.exam2p_recordId,
            exam2p_action: 'DELETE',
            exam2p_user: data.exam2p_user,
            exam2p_detail: data.exam2p_detail || 'Registro eliminado via RabbitMQ',
        };
        return this.auditService.create(auditLog);
    }
    async handleRecordCreated(data) {
        console.log('🐰 Evento recibido [exam2p.record.created]:', data);
        const auditLog = {
            exam2p_entity: data.exam2p_entity,
            exam2p_recordId: data.exam2p_recordId,
            exam2p_action: 'CREATED',
            exam2p_user: data.exam2p_user,
            exam2p_detail: data.exam2p_detail || 'Registro creado via RabbitMQ',
        };
        return this.auditService.create(auditLog);
    }
    async handleRecordUpdated(data) {
        console.log('🐰 Evento recibido [exam2p.record.updated]:', data);
        const auditLog = {
            exam2p_entity: data.exam2p_entity,
            exam2p_recordId: data.exam2p_recordId,
            exam2p_action: 'UPDATE',
            exam2p_user: data.exam2p_user,
            exam2p_detail: data.exam2p_detail || 'Registro actualizado via RabbitMQ',
        };
        return this.auditService.create(auditLog);
    }
    async findAll(entity, action) {
        console.log('📡 GET /exam2p-audit - Consultando registros de auditoría');
        if (entity) {
            return this.auditService.findByEntity(entity);
        }
        if (action) {
            return this.auditService.findByAction(action);
        }
        return this.auditService.findAll();
    }
};
exports.AuditController = AuditController;
__decorate([
    (0, microservices_1.EventPattern)('exam2p.record.deleted'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_audit_log_dto_1.CreateAuditLogDto]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "handleRecordDeleted", null);
__decorate([
    (0, microservices_1.EventPattern)('exam2p.record.created'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_audit_log_dto_1.CreateAuditLogDto]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "handleRecordCreated", null);
__decorate([
    (0, microservices_1.EventPattern)('exam2p.record.updated'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_audit_log_dto_1.CreateAuditLogDto]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "handleRecordUpdated", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('entity')),
    __param(1, (0, common_1.Query)('action')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], AuditController.prototype, "findAll", null);
exports.AuditController = AuditController = __decorate([
    (0, common_1.Controller)('exam2p-audit'),
    __metadata("design:paramtypes", [audit_service_1.AuditService])
], AuditController);
//# sourceMappingURL=audit.controller.js.map