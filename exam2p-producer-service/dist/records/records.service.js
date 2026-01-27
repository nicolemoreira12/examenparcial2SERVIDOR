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
exports.RecordsService = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
let RecordsService = class RecordsService {
    constructor(auditClient) {
        this.auditClient = auditClient;
        this.records = [];
        this.nextId = 1;
    }
    async onModuleInit() {
        await this.auditClient.connect();
        console.log('✅ Conectado a RabbitMQ para emitir eventos');
    }
    create(name, description, user) {
        const record = {
            id: this.nextId++,
            name,
            description,
        };
        this.records.push(record);
        this.auditClient.emit('exam2p.record.created', {
            exam2p_entity: 'Record',
            exam2p_recordId: record.id,
            exam2p_action: 'CREATED',
            exam2p_user: user,
            exam2p_detail: `Registro creado: ${record.name}`,
        });
        console.log(`📤 Evento emitido: exam2p.record.created para Record ID: ${record.id}`);
        return record;
    }
    update(id, name, description, user) {
        const record = this.records.find(r => r.id === id);
        if (!record)
            return null;
        const oldName = record.name;
        record.name = name;
        record.description = description;
        this.auditClient.emit('exam2p.record.updated', {
            exam2p_entity: 'Record',
            exam2p_recordId: record.id,
            exam2p_action: 'UPDATE',
            exam2p_user: user,
            exam2p_detail: `Registro actualizado: ${oldName} -> ${record.name}`,
        });
        console.log(`📤 Evento emitido: exam2p.record.updated para Record ID: ${record.id}`);
        return record;
    }
    delete(id, user) {
        const index = this.records.findIndex(r => r.id === id);
        if (index === -1)
            return false;
        const deletedRecord = this.records[index];
        this.records.splice(index, 1);
        this.auditClient.emit('exam2p.record.deleted', {
            exam2p_entity: 'Record',
            exam2p_recordId: deletedRecord.id,
            exam2p_action: 'DELETE',
            exam2p_user: user,
            exam2p_detail: `Registro eliminado: ${deletedRecord.name}`,
        });
        console.log(`📤 Evento emitido: exam2p.record.deleted para Record ID: ${deletedRecord.id}`);
        return true;
    }
    findAll() {
        return this.records;
    }
};
exports.RecordsService = RecordsService;
exports.RecordsService = RecordsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('AUDIT_SERVICE')),
    __metadata("design:paramtypes", [microservices_1.ClientProxy])
], RecordsService);
//# sourceMappingURL=records.service.js.map