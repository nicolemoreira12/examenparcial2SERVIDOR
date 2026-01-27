"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    await app.listen(3000);
    console.log('🚀 exam2p-producer-service está corriendo en http://localhost:3000');
    console.log('📤 Listo para emitir eventos a RabbitMQ');
    console.log('');
    console.log('Endpoints disponibles:');
    console.log('  POST /records        - Crear un registro (emite exam2p.record.created)');
    console.log('  PUT  /records/:id    - Actualizar un registro (emite exam2p.record.updated)');
    console.log('  DELETE /records/:id  - Eliminar un registro (emite exam2p.record.deleted)');
}
bootstrap();
//# sourceMappingURL=main.js.map