import { Injectable, NotFoundException } from "@nestjs/common";

import type { CreateTaskDto } from "./dto/create-task.dto";
import type { UpdateTaskDto } from "./dto/update-task.dto";

@Injectable()
export class TaskService {
  private tasks = [
    {
      id: 1,
      title: "Task 1",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Task 2",
      isCompleted: true,
    },
  ];

  findAll() {
    return this.tasks;
  }

  findById(id: number) {
    const task = this.tasks.find(t => t.id === id);

    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }

  create(dto: CreateTaskDto) {
    const newTask = {
      id: Math.floor(Math.random() * 1000),
      title: dto.title,
      isCompleted: false,
      priority: dto.priority,
      description: dto.description,
    };

    this.tasks.push(newTask);

    return this.tasks;
  }

  update(id: number, dto: UpdateTaskDto) {
    const { title, isCompleted } = dto;
    const task = this.findById(id);
    console.log(title);

    task.title = title;
    task.isCompleted = isCompleted;

    return task;
  }

  patchTask(id: number, dto: Partial<UpdateTaskDto>) {
    const task = this.findById(id);

    if (!task) {
      return null;
    }

    Object.assign(task, dto);

    return task;
  }

  deleteTask(id: number) {
    const task = this.findById(id);

    if (!task) {
      return null;
    }

    this.tasks = this.tasks.filter(t => t.id !== task.id);

    return task;
  }
}
