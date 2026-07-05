import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Comprendre REST',
      startedAt: new Date('2026-07-05T09:00:00.000Z'),
      isCompleted: false,
    },
  ];

  private nextId = 2;

  findAll(): Task[] {
    return this.tasks;
  }

  findByTitle(title: string): Task {
    const decodedTitle = decodeURIComponent(title);
    const task = this.tasks.find(
      (currentTask) => currentTask.title.toLowerCase() === decodedTitle.toLowerCase(),
    );

    if (!task) {
      throw new NotFoundException(`Task avec le title "${decodedTitle}" introuvable`);
    }

    return task;
  }

  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.nextId,
      title: createTaskDto.title,
      startedAt: new Date(createTaskDto.startedAt),
      isCompleted: createTaskDto.isCompleted,
    };

    this.tasks.push(newTask);
    this.nextId++;

    return newTask;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      throw new NotFoundException(`Task avec l'id ${id} introuvable`);
    }

    const currentTask = this.tasks[taskIndex];
    const updatedTask: Task = {
      ...currentTask,
      ...updateTaskDto,
      startedAt: updateTaskDto.startedAt ? new Date(updateTaskDto.startedAt) : currentTask.startedAt,
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  remove(id: number): void {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      throw new NotFoundException(`Task avec l'id ${id} introuvable`);
    }

    this.tasks.splice(taskIndex, 1);
  }
}
