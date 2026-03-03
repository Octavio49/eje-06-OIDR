import { Module } from '@nestjs/common';
import { DocentesController } from './docentes.controller';

@Module({
  controllers: [DocentesController]
})
export class DocentesModule {}
