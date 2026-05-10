import { Controller, Post, Body, Bind, Dependencies } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
@Dependencies(AuthService)
export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  @Post('register')
  @Bind(Body()) 
  register(body) {
    return this.authService.register(body);
  }

  @Post('login')
  @Bind(Body()) 
  login(body) {
    return this.authService.login(body);
  }
}