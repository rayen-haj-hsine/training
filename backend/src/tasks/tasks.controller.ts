import { Controller, Injectable, Post } from '@nestjs/common';
import { Get, Param, Body, Put, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {

    constructor(private readonly tasksService: TasksService) { }

    @Get()
    getAll() {
        return this.tasksService.getAllTasks();
    }

    @Get(':id')
    getTaskById(@Param('id') id: string) {
        return this.tasksService.getTaskById(id);
    }
    @Post()
    create(@Body() createTaskDto: { title: string; description: string }) {
        return this.tasksService.createTask(createTaskDto.title, createTaskDto.description);
    }
    @Put(':id')
    update(@Param('id') id: string, @Body() updateTaskDto: Partial<{ title: string; description: string; completed: boolean }>) {
        return this.tasksService.updateTask(id, updateTaskDto);
    }


    @Delete(':id')
    deleteTask(@Param('id') id: string) {
        return this.tasksService.deleteTask(id);
    }
}
