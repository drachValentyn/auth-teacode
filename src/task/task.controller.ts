import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { TaskService } from "./task.service";

@ApiTags("Task")
@Controller("task")
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get("all")
  getTasks() {
    return this.taskService.findAll();
  }

  @Get(":id")
  getTask(@Param("id") id: string) {
    return this.taskService.findById(+id);
  }

  @Post()
  createTask(@Body() dto: CreateTaskDto) {
    return this.taskService.create(dto);
  }

  @Put(":id")
  updateTask(@Param("id") id: string, @Body() dto: UpdateTaskDto) {
    return this.taskService.update(+id, dto);
  }

  @Patch(":id")
  patchTask(@Param("id") id: string, @Body() dto: UpdateTaskDto) {
    return this.taskService.patchTask(+id, dto);
  }

  @Delete(":id")
  deleteTask(@Param("id") id: string) {
    return this.taskService.deleteTask(+id);
  }
}
