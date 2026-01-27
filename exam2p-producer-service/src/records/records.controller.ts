import { Controller, Get, Post, Put, Delete, Body, Param, Headers } from '@nestjs/common';
import { RecordsService, Record } from './records.service';

@Controller('records')
export class RecordsController {
  constructor(private readonly recordsService: RecordsService) {}

  @Get()
  findAll(): Record[] {
    return this.recordsService.findAll();
  }

  @Post()
  create(
    @Body() body: { name: string; description: string },
    @Headers('x-user') user: string = 'anonymous',
  ): Record {
    console.log(`📝 Creando registro: ${body.name}`);
    return this.recordsService.create(body.name, body.description, user);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: { name: string; description: string },
    @Headers('x-user') user: string = 'anonymous',
  ): Record | { error: string } {
    console.log(`📝 Actualizando registro ID: ${id}`);
    const result = this.recordsService.update(parseInt(id), body.name, body.description, user);
    if (!result) {
      return { error: 'Registro no encontrado' };
    }
    return result;
  }

  @Delete(':id')
  delete(
    @Param('id') id: string,
    @Headers('x-user') user: string = 'anonymous',
  ): { success: boolean; message: string } {
    console.log(`🗑️ Eliminando registro ID: ${id}`);
    const success = this.recordsService.delete(parseInt(id), user);
    return {
      success,
      message: success ? 'Registro eliminado correctamente' : 'Registro no encontrado',
    };
  }
}
