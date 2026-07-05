import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './task.entity';
import { TasksService } from './tasks.service';

@ApiTags('Tasks')
@ApiBearerAuth()
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'Récupérer la liste des tasks' })
  @ApiResponse({ status: 200, description: 'Liste des tasks récupérée avec succès', type: [Task] })
  findAll(): Task[] {
    return this.tasksService.findAll();
  }

  @Get('title/:title')
  @ApiOperation({ summary: 'Récupérer une task par son title' })
  @ApiParam({ name: 'title', example: 'Comprendre REST' })
  @ApiResponse({ status: 200, description: 'Task trouvée', type: Task })
  @ApiResponse({ status: 404, description: 'Task introuvable' })
  findByTitle(@Param('title') title: string): Task {
    return this.tasksService.findByTitle(title);
  }

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle task' })
  @ApiBody({ type: CreateTaskDto })
  @ApiResponse({ status: 201, description: 'Task créée avec succès', type: Task })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  create(@Body() createTaskDto: CreateTaskDto): Task {
    return this.tasksService.create(createTaskDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier partiellement une task' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({ type: UpdateTaskDto })
  @ApiResponse({ status: 200, description: 'Task modifiée avec succès', type: Task })
  @ApiResponse({ status: 404, description: 'Task introuvable' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto): Task {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une task par son id' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 204, description: 'Task supprimée avec succès' })
  @ApiResponse({ status: 404, description: 'Task introuvable' })
  remove(@Param('id', ParseIntPipe) id: number): void {
    return this.tasksService.remove(id);
  }
}
