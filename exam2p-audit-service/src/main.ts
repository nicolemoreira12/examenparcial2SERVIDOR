import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  // Crear aplicación HTTP para el endpoint REST
  const app = await NestFactory.create(AppModule);
  
  // Conectar microservicio RabbitMQ
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'exam2p_audit_queue',
      queueOptions: {
        durable: true,
      },
    },
  });

  // Iniciar todos los microservicios
  await app.startAllMicroservices();
  
  // Iniciar servidor HTTP en puerto 3001
  await app.listen(3001);
  
  console.log('🚀 exam2p-audit-service está corriendo en http://localhost:3001');
  console.log('🐰 Conectado a RabbitMQ - Escuchando eventos...');
}
bootstrap();
