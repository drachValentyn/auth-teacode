import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest() as Request;
    const token = request.headers["authorization"];

    if (!token || token !== "mysecrettoken") {
      throw new UnauthorizedException("Invalid or missing token");
    }

    return true;
  }
}
