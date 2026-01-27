# ============================================
# PROYECTO DE AUDITORÍA - TALLER 1
# Microservicio + RabbitMQ
# ============================================

## Estructura del Proyecto

```
examen/
├── docker-compose.yml              # RabbitMQ
├── exam2p-audit-service/           # Microservicio de Auditoría (Consumidor)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── audit/
│   │       ├── audit.module.ts
│   │       ├── audit.controller.ts
│   │       ├── audit.service.ts
│   │       ├── entities/
│   │       │   └── exam2p-audit-log.entity.ts
│   │       └── dto/
│   │           └── create-audit-log.dto.ts
│   └── package.json
└── exam2p-producer-service/        # Microservicio Productor (Emisor de eventos)
    ├── src/
    │   ├── main.ts
    │   ├── app.module.ts
    │   └── records/
    │       ├── records.controller.ts
    │       └── records.service.ts
    └── package.json
```

## Entidad: Exam2PAuditLog

| Atributo | Tipo | Descripción |
|----------|------|-------------|
| logId | number | PK, autoincrement |
| exam2p_entity | string | Nombre de la entidad afectada |
| exam2p_recordId | number | ID del registro modificado/eliminado |
| exam2p_action | string | "CREATED" \| "UPDATE" \| "DELETE" |
| exam2p_user | string | Usuario que realizó la acción |
| exam2p_timestamp | Date | Fecha y hora de la creación |
| exam2p_detail | string | Descripción adicional |

## Instrucciones de Ejecución

### 1. Iniciar RabbitMQ con Docker

```bash
cd c:\Users\HP\Downloads\examen
docker-compose up -d
```

Acceder a la interfaz de RabbitMQ: http://localhost:15672
- Usuario: guest
- Contraseña: guest

### 2. Iniciar el Microservicio de Auditoría (Consumidor)

```bash
cd exam2p-audit-service
npm install
npm run start:dev
```

El servicio correrá en: http://localhost:3001

### 3. Iniciar el Microservicio Productor (Emisor)

```bash
cd exam2p-producer-service
npm install
npm run start:dev
```

El servicio correrá en: http://localhost:3000

## Pruebas

### Crear un registro (emite exam2p.record.created)
```bash
curl -X POST http://localhost:3000/records \
  -H "Content-Type: application/json" \
  -H "x-user: admin" \
  -d '{"name": "Producto 1", "description": "Descripcion del producto"}'
```

### Actualizar un registro (emite exam2p.record.updated)
```bash
curl -X PUT http://localhost:3000/records/1 \
  -H "Content-Type: application/json" \
  -H "x-user: admin" \
  -d '{"name": "Producto Actualizado", "description": "Nueva descripcion"}'
```

### Eliminar un registro (emite exam2p.record.deleted)
```bash
curl -X DELETE http://localhost:3000/records/1 \
  -H "x-user: admin"
```

### Consultar registros de auditoría (GET /exam2p-audit)
```bash
curl http://localhost:3001/exam2p-audit
```

### Filtrar por entidad
```bash
curl "http://localhost:3001/exam2p-audit?entity=Record"
```

### Filtrar por acción
```bash
curl "http://localhost:3001/exam2p-audit?action=DELETE"
```

## Evidencia Esperada

1. **Código**: ✅ Implementado
   - Entidad `Exam2PAuditLog` con todos los atributos
   - `@EventPattern('exam2p.record.deleted')` en el controlador
   - Endpoint REST `GET /exam2p-audit`

2. **Mensaje en RabbitMQ**: Ver en http://localhost:15672
   - Cola: `exam2p_audit_queue`
   - Eventos: `exam2p.record.deleted`, `exam2p.record.created`, `exam2p.record.updated`

3. **Registro en BD**: Archivo SQLite `exam2p_audit.sqlite`
   - Se crea automáticamente al iniciar el servicio
   - Contiene la tabla `exam2p_audit_log`

## Componentes Implementados

| Componente | Nombre | Estado |
|------------|--------|--------|
| Microservicio | exam2p-audit-service | ✅ |
| Evento RabbitMQ | exam2p.record.deleted | ✅ |
| Endpoint REST | GET /exam2p-audit | ✅ |
