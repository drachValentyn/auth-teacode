import { Body, Controller, Post } from "@nestjs/common";

import { ActorService } from "./actor.service";
import { CreateActorDto } from "./dto/create-actor.dto";

@Controller("actor")
export class ActorController {
  constructor(private readonly actorService: ActorService) {}

  @Post()
  async create(@Body() createActorDto: CreateActorDto) {
    return this.actorService.create(createActorDto);
  }
}
