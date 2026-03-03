import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('materias')
export class MateriasController {
    /*
    http://localhost:3000/materias
    http://127.0.0.1:3000/materias
    http://192.168.1.78:2000/materias
    */

    //Get - Listado de las materias
    @Get()
    findAll(){
        return[
            {id:1, nombre:'Matematicas', docente:'Juan'},
            {id:2, nombre:"Programacion", docente:'Alberto'}
        ];
    }

    /*
    http://localhost:3000/materias/2
    http://127.0.0.1:3000/materias/5
    http://192.168.1.78:2000/materias/4
    */
    //Get - Obtener una sola materia por id
    @Get(':id')
    findById(@Param('id') id:string){
        return {id}
    }

    /*
    http://localhost:3000/materias
    http://127.0.0.1:3000/materias
    http://192.168.1.78:2000/materias
    */
    @Post()
    create(@Body() materia:{}){
        return materia;
    }

    /*
    http://localhost:3000/materias/2
    http://127.0.0.1:3000/materias/3
    http://192.168.1.78:2000/materias/4
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() materiaUpdate:{}){
        return materiaUpdate;
    }

    /*
    http://localhost:3000/materias/2
    http://127.0.0.1:3000/materias/3
    http://192.168.1.78:2000/materias/4
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return {id}
    }


}
