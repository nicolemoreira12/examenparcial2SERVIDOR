import { RecordsService, Record } from './records.service';
export declare class RecordsController {
    private readonly recordsService;
    constructor(recordsService: RecordsService);
    findAll(): Record[];
    create(body: {
        name: string;
        description: string;
    }, user?: string): Record;
    update(id: string, body: {
        name: string;
        description: string;
    }, user?: string): Record | {
        error: string;
    };
    delete(id: string, user?: string): {
        success: boolean;
        message: string;
    };
}
