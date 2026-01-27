import { ClientProxy } from '@nestjs/microservices';
export interface Record {
    id: number;
    name: string;
    description: string;
}
export declare class RecordsService {
    private readonly auditClient;
    private records;
    private nextId;
    constructor(auditClient: ClientProxy);
    onModuleInit(): Promise<void>;
    create(name: string, description: string, user: string): Record;
    update(id: number, name: string, description: string, user: string): Record | null;
    delete(id: number, user: string): boolean;
    findAll(): Record[];
}
