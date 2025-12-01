import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { AuthService } from './auth.service';

import { RegisterDto } from './dto/register.dto';
import { Request as UserRequest } from './types/request.type';
import { LoginResponseInterceptor } from './interceptors/login-response.interceptor';
import { RegisterResponseInterceptor } from './interceptors/register-response.interceptor';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseInterceptors(RegisterResponseInterceptor)
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @UseInterceptors(LoginResponseInterceptor)
  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Request() req: UserRequest) {
    return this.authService.login(req.user);
  }
}
