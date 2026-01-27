export declare class CreateAuditLogDto {
    exam2p_entity: string;
    exam2p_recordId: number;
    exam2p_action: 'CREATED' | 'UPDATE' | 'DELETE';
    exam2p_user: string;
    exam2p_detail?: string;
}
