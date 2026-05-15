import { Controller, Post, Body, UseGuards, ForbiddenException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { CurrentUser } from './current-user.decorator';
import { User } from '../users/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return await this.authService.register(registerDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }

  @Post('invalidate-all-sessions')
  @UseGuards(JwtAuthGuard)
  async invalidateAllSessions(@CurrentUser() user: User) {
    if (user.role !== 'admin') {
      throw new ForbiddenException('Admin only');
    }
    await this.authService.invalidateAllSessions();
    return { message: 'All sessions invalidated. All users must login again.' };
  }
}
