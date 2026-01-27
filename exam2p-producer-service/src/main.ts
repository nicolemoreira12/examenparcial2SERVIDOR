import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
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
