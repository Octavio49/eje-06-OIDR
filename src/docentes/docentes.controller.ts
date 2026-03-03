import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('docentes')
export class DocentesController {

    /*
    http://localhost:3000/docentes
    http://127.0.0.1:3000/docentes
    http://192.168.1.78:2000/docentes
    */
    @Get()
    findAll(){
        return [
            {id:1, nombre:'Alfonso', apellido:'Garcia'},
            {id:2, nombre:'Jorge', apellido:'Gallardo'}
        ];
    }

    /*
    http://localhost:3000/docentes/3
    http://127.0.0.1:3000/docentes/2
    http://192.168.1.78:2000/docentes/5
    */
    @Get(':id')
    findById(@Param('id') id:string){
        return {id}
    }

    /*
    http://localhost:3000/docentes
    http://127.0.0.1:3000/docentes
    http://192.168.1.78:2000/docentes
    */
    @Post()
    create(@Body() docente:{}){
        return docente
    }

    /*
    http://localhost:3000/docentes/2
    http://127.0.0.1:3000/docentes/3
    http://192.168.1.78:2000/docentes/4
    */
    @Put(':id')
    update(@Param('id') id:string, @Body() updateDocente:{}){
        return updateDocente
    }

    /*
    http://localhost:3000/docentes/3
    http://127.0.0.1:3000/docentes/4
    http://192.168.1.78:2000/docentes/5
    */
    @Delete(':id')
    delete(@Param('id') id:string){
        return {id}
    }

}
