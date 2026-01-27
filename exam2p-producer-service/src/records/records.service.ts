import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

export interface Record {
  id: number;
  name: string;
  description: string;
}

@Injectable()
export class RecordsService {
  private records: Record[] = [];
  private nextId = 1;

  constructor(
    @Inject('AUDIT_SERVICE') private readonly auditClient: ClientProxy,
  ) {}

  async onModuleInit() {
    await this.auditClient.connect();
    console.log('✅ Conectado a RabbitMQ para emitir eventos');
  }

  create(name: string, description: string, user: string): Record {
    const record: Record = {
      id: this.nextId++,
      name,
      description,
    };
    this.records.push(record);

    // Emitir evento exam2p.record.created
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

  update(id: number, name: string, description: string, user: string): Record | null {
    const record = this.records.find(r => r.id === id);
    if (!record) return null;

    const oldName = record.name;
    record.name = name;
    record.description = description;

    // Emitir evento exam2p.record.updated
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

  delete(id: number, user: string): boolean {
    const index = this.records.findIndex(r => r.id === id);
    if (index === -1) return false;

    const deletedRecord = this.records[index];
    this.records.splice(index, 1);

    // Emitir evento exam2p.record.deleted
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

  findAll(): Record[] {
    return this.records;
  }
}
