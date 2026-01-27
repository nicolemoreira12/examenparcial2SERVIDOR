"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: ['amqp://localhost:5672'],
            queue: 'exam2p_audit_queue',
            queueOptions: {
                durable: true,
            },
        },
    });
    await app.startAllMicroservices();
    await app.listen(3001);
    console.log('🚀 exam2p-audit-service está corriendo en http://localhost:3001');
    console.log('🐰 Conectado a RabbitMQ - Escuchando eventos...');
}
bootstrap();
//# sourceMappingURL=main.js.map