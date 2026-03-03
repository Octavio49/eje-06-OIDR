import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('usuarios')
export class UsuariosController {
    /*
    http://localhost:3000/usuarios
    http://127.0.0.1:3000/usuarios
    http://192.168.1.78:2000/usuarios
    */

    //GET - El listado de todos los usuarios
    @Get()
    findAll(){
        return [
            {id:1, nombre:'Jose', email:'jose@gmail.com'},
            {id:2, nombre:'pedro', email:'pedro@gmail.com'}
        ];
    }


    /*
    http://localhost:3000/usuarios/1
    http://127.0.0.1:3000/usuarios/2
    http://192.168.1.78:2000/usuarios/23
    */
    //Get - Un usuario - id
    @Get(':id')
    findById(@Param('id') id:string){
        return {id}
    }

    /*
    http://localhost:3000/usuarios
    http://127.0.0.1:3000/usuarios
    http://192.168.1.78:2000/usuarios
    */
    @Post()
    create(@Body() usuario:{}){
        return usuario;
    }

    /*
    http://localhost:3000/usuarios/2
    http://127.0.0.1:3000/usuarios/2
    http://192.168.1.78:2000/usuarios/2
    */
   @Put(':id')
   update(@Param('id') id:string, @Body() updateUsuario:{}){
    return updateUsuario;
   }

    /*
    http://localhost:3000/usuarios/2
    http://127.0.0.1:3000/usuarios/2
    http://192.168.1.78:2000/usuarios/2
    */
   @Delete(':id')
   delete(@Param('id') id:string){
    return {id};
   }

}
