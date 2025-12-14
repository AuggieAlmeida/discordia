import { Body, Controller, HttpCode, Post, UseGuards, Request, Get } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SecurityConfig } from '../../config/security.config';

@Controller('auth')
@UseGuards(ThrottlerGuard)
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {
    const { email, username, password } = body;
    const sanitizedBody = SecurityConfig.sanitizeObject(body);
    return this.auth.register({ email: sanitizedBody.email, username: sanitizedBody.username, password });
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: LoginDto) {
    const { email, password } = body;
    const sanitizedBody = SecurityConfig.sanitizeObject(body);
    return this.auth.login(sanitizedBody.email, password);
  }

  @Post('refresh')
  @HttpCode(200)
  async refresh(@Body() body: { userId: string; refreshToken: string }) {
    const { userId, refreshToken } = body;
    return this.auth.refreshToken(userId, refreshToken);
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  @HttpCode(200)
  async logout(@Request() req: any) {
    const userId = req.user.id;
    const accessToken = req.headers.authorization?.replace('Bearer ', '');
    await this.auth.logout(userId, accessToken);
    return { message: 'Logged out successfully' };
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return SecurityConfig.sanitizeObject(req.user);
  }

  @Post('forgot-password')
  @HttpCode(200)
  async forgotPassword() {
    // Placeholder endpoint for frontend integration. In production, send email with token.
    return { ok: true };
  }
}
