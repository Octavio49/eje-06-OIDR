import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { MateriasModule } from './materias/materias.module';
import { DocentesModule } from './docentes/docentes.module';

@Module({
  imports: [UsuariosModule, MateriasModule, DocentesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
