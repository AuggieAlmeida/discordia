import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService, CreateUserInput } from '../users/users.service';
import { PrismaService } from '../../core/prisma.service';
import { TokenBlacklistService } from '../../common/services/token-blacklist.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  private readonly logger = new Logger('AuthService');

  constructor(
    private readonly jwt: JwtService,
    private readonly users: UsersService,
    private readonly prisma: PrismaService,
    private readonly tokenBlacklistService: TokenBlacklistService,
  ) {}

  async register(input: CreateUserInput) {
    this.logger.log(`Tentativa de registro para email: ${input.email}`);
    try {
      const user = await this.users.createUser(input);
      const tokens = await this.generateTokens(user.id, user.email, user.username, user.role);
      await this.updateRefreshToken(user.id, tokens.refreshToken);
      this.logger.log(`Usuário registrado com sucesso: ${user.id}`);
      return { user, ...tokens };
    } catch (error) {
      this.logger.error(`Falha no registro para email: ${input.email}`, (error as Error).stack);
      throw error;
    }
  }

  async login(email: string, password: string) {
    this.logger.log(`Tentativa de login para email: ${email}`);
    try {
      const user = await this.users.validateCredentials(email, password);
      if (!user) {
        this.logger.warn(`Credenciais inválidas para email: ${email}`);
        throw new UnauthorizedException('Credenciais inválidas');
      }
      const tokens = await this.generateTokens(user.id, user.email, user.username, user.role);
      await this.updateRefreshToken(user.id, tokens.refreshToken);
      this.logger.log(`Login bem-sucedido para usuário: ${user.id}`);
      return { user, ...tokens };
    } catch (error) {
      if (!(error instanceof UnauthorizedException)) {
        this.logger.error(`Erro durante login para email: ${email}`, (error as Error).stack);
      }
      throw error;
    }
  }

  async refreshToken(userId: string, refreshToken: string) {
    this.logger.log(`Tentativa de refresh token para usuário: ${userId}`);
    try {
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (!user || !user.refreshToken) {
        this.logger.warn(`Refresh token inválido ou inexistente para usuário: ${userId}`);
        throw new UnauthorizedException('Access denied');
      }

      const refreshTokenMatches = await bcrypt.compare(refreshToken, user.refreshToken);
      if (!refreshTokenMatches) {
        this.logger.warn(`Refresh token não corresponde para usuário: ${userId}`);
        throw new UnauthorizedException('Access denied');
      }

      const tokens = await this.generateTokens(user.id, user.email, user.username, user.role);
      await this.updateRefreshToken(user.id, tokens.refreshToken);
      this.logger.log(`Refresh token bem-sucedido para usuário: ${userId}`);
      return tokens;
    } catch (error) {
      if (!(error instanceof UnauthorizedException)) {
        this.logger.error(`Erro durante refresh token para usuário: ${userId}`, (error as Error).stack);
      }
      throw error;
    }
  }

  async logout(userId: string, accessToken?: string) {
    this.logger.log(`Logout para usuário: ${userId}`);
    try {
      // Clear refresh token from database
      await this.prisma.user.update({
        where: { id: userId },
        data: { refreshToken: null },
      });

      // Blacklist access token if provided
      if (accessToken) {
        // Extract expiration time from token (assuming 15m)
        const expiresIn = 15 * 60; // 15 minutes in seconds
        await this.tokenBlacklistService.blacklistToken(accessToken, expiresIn);
      }

      this.logger.log(`Logout bem-sucedido para usuário: ${userId}`);
    } catch (error) {
      this.logger.error(`Erro durante logout para usuário: ${userId}`, (error as Error).stack);
      throw error;
    }
  }

  private async generateTokens(id: string, email: string, username: string, role: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(
        { sub: id, email, username, role },
        { expiresIn: '15m' },
      ),
      this.jwt.signAsync(
        { sub: id, email, username, role },
        { expiresIn: '7d' },
      ),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async updateRefreshToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: hashedRefreshToken },
    });
  }
}
