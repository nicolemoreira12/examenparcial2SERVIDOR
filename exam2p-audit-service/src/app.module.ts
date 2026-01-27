import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditModule } from './audit/audit.module';
import { Exam2PAuditLog } from './audit/entities/exam2p-audit-log.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'exam2p_audit.sqlite',
      entities: [Exam2PAuditLog],
      synchronize: true,
    }),
    AuditModule,
  ],
})
export class AppModule {}
