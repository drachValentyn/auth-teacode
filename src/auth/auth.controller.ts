import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import type { Request, Response } from "express";
import { User } from "generated/prisma/client";

import { AuthService } from "./auth.service";
import { Authorization } from "./decorators/auth.decorator";
import { Authorized } from "./decorators/authorized.decorator";
import { AuthResponse } from "./dto/auth.dto";
import { LoginRequest } from "./dto/login.dto";
import { RegisterRequest } from "./dto/register.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: "Create account",
    description: "Create new user acccount",
  })
  @ApiOkResponse({ type: AuthResponse })
  @ApiBadRequestResponse({ description: "Incorrect input data" })
  @ApiConflictResponse({
    description: "User is exist",
  })
  @Post("register")
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: RegisterRequest,
  ) {
    return await this.authService.register(res, dto);
  }

  @ApiOperation({
    summary: "Login to account",
    description: "Login user to account and get access token",
  })
  @ApiOkResponse({ type: AuthResponse })
  @ApiBadRequestResponse({ description: "Incorrect input data" })
  @ApiNotFoundResponse({ description: "User not found" })
  @Post("login")
  @HttpCode(HttpStatus.OK)
  async login(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: LoginRequest,
  ) {
    return await this.authService.login(res, dto);
  }

  @ApiOperation({
    summary: "Refresh Token",
    description: "Generate new access token",
  })
  @ApiOkResponse({ type: AuthResponse })
  @ApiUnauthorizedResponse({ description: "Unavailable refresh token" })
  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return await this.authService.refresh(req, res);
  }

  @ApiOperation({
    summary: "Logout from account",
  })
  @Post("logout")
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response) {
    return await this.authService.logout(res);
  }

  @Authorization()
  @Get("@me")
  @HttpCode(HttpStatus.OK)
  async me(@Authorized("id") id: string) {
    return { id };
  }
}
