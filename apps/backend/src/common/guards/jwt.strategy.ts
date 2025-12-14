import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../core/prisma.service';
import { TokenBlacklistService } from '../services/token-blacklist.service';

export interface JwtPayload {
  sub: string;
  email: string;
  username: string;
  role: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokenBlacklistService: TokenBlacklistService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'discordia-dev-secret',
    });
  }

  async validate(payload: JwtPayload, done: (error: any, user?: any) => void) {
    try {
      // Check if token is blacklisted (token is available in the request object)
      const token = (this as any).getTokenFromRequest();
      if (token) {
        const isBlacklisted = await this.tokenBlacklistService.isTokenBlacklisted(token);
        if (isBlacklisted) {
          return done(new UnauthorizedException('Token has been revoked'), null);
        }
      }

      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });

      if (!user) {
        return done(new UnauthorizedException('User not found'), null);
      }

      return done(null, {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      });
    } catch (error) {
      return done(error, null);
    }
  }

  private getTokenFromRequest(): string | null {
    // This is a simplified way to get the token; in practice, you might need to access the request
    // This method assumes the token is available in the strategy context
    return null; // Placeholder - implement based on your needs
  }
}
