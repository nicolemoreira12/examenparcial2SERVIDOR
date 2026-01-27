# Script de prueba para Windows PowerShell
# Ejecutar después de iniciar ambos microservicios

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  PRUEBAS - Taller 1: Microservicio + RabbitMQ" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Esperar un momento para asegurar que los servicios estén listos
Start-Sleep -Seconds 2

Write-Host "1. Creando un registro..." -ForegroundColor Yellow
$createResponse = Invoke-RestMethod -Uri "http://localhost:3000/records" `
    -Method POST `
    -ContentType "application/json" `
    -Headers @{"x-user"="admin"} `
    -Body '{"name": "Producto Test", "description": "Descripcion de prueba"}'
Write-Host "   Respuesta: $($createResponse | ConvertTo-Json)" -ForegroundColor Green

Start-Sleep -Seconds 1

Write-Host ""
Write-Host "2. Actualizando el registro..." -ForegroundColor Yellow
$updateResponse = Invoke-RestMethod -Uri "http://localhost:3000/records/1" `
    -Method PUT `
    -ContentType "application/json" `
    -Headers @{"x-user"="admin"} `
    -Body '{"name": "Producto Actualizado", "description": "Nueva descripcion"}'
Write-Host "   Respuesta: $($updateResponse | ConvertTo-Json)" -ForegroundColor Green

Start-Sleep -Seconds 1

Write-Host ""
Write-Host "3. Eliminando el registro..." -ForegroundColor Yellow
$deleteResponse = Invoke-RestMethod -Uri "http://localhost:3000/records/1" `
    -Method DELETE `
    -Headers @{"x-user"="admin"}
Write-Host "   Respuesta: $($deleteResponse | ConvertTo-Json)" -ForegroundColor Green

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "4. Consultando registros de auditoria (GET /exam2p-audit)..." -ForegroundColor Yellow
$auditLogs = Invoke-RestMethod -Uri "http://localhost:3001/exam2p-audit" -Method GET
Write-Host "   Registros de auditoria:" -ForegroundColor Green
$auditLogs | ForEach-Object {
    Write-Host "   - LogId: $($_.logId) | Entidad: $($_.exam2p_entity) | Accion: $($_.exam2p_action) | Usuario: $($_.exam2p_user)" -ForegroundColor White
}

Write-Host ""
Write-Host "5. Filtrando por accion DELETE..." -ForegroundColor Yellow
$deleteLogs = Invoke-RestMethod -Uri "http://localhost:3001/exam2p-audit?action=DELETE" -Method GET
Write-Host "   Registros DELETE encontrados: $($deleteLogs.Count)" -ForegroundColor Green

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  PRUEBAS COMPLETADAS" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Verifica:" -ForegroundColor Magenta
Write-Host "  - RabbitMQ UI: http://localhost:15672" -ForegroundColor White
Write-Host "  - Base de datos: exam2p-audit-service/exam2p_audit.sqlite" -ForegroundColor White
