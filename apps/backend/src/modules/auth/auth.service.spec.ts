import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../core/prisma.service';
import { TokenBlacklistService } from '../../common/services/token-blacklist.service';
import { BadRequestException, UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: jest.Mocked<UsersService>;
  let jwtService: jest.Mocked<JwtService>;
  let configService: jest.Mocked<ConfigService>;
  let prismaService: jest.Mocked<PrismaService>;
  let tokenBlacklistService: jest.Mocked<TokenBlacklistService>;

  beforeEach(async () => {
    const mockUsersService = {
      createUser: jest.fn(),
      findByEmail: jest.fn(),
      validateCredentials: jest.fn(),
    };

    const mockJwtService = {
      signAsync: jest.fn(),
      verifyAsync: jest.fn(),
    };

    const mockConfigService = {
      get: jest.fn(),
    };

    const mockTokenBlacklistService = {
      blacklistToken: jest.fn(),
      isTokenBlacklisted: jest.fn(),
    };

    const mockPrismaService = {
      $connect: jest.fn(),
      $disconnect: jest.fn(),
      user: {
        findUnique: jest.fn().mockResolvedValue(null),
        update: jest.fn().mockResolvedValue(null),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: TokenBlacklistService,
          useValue: mockTokenBlacklistService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get(UsersService);
    jwtService = module.get(JwtService);
    configService = module.get(ConfigService);
    prismaService = module.get(PrismaService);
    tokenBlacklistService = module.get(TokenBlacklistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const registerDto = {
        email: 'test@example.com',
        username: 'testuser',
        password: 'password123',
      };

      const mockUser = {
        id: '1',
        email: registerDto.email,
        username: registerDto.username,
        role: 'member' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockTokens = {
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
      };

      usersService.createUser.mockResolvedValue(mockUser);
      jwtService.signAsync.mockResolvedValueOnce('access-token');
      jwtService.signAsync.mockResolvedValueOnce('refresh-token');
      (prismaService.user.update as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.register(registerDto);

      expect(usersService.createUser).toHaveBeenCalledWith(registerDto);
      expect(jwtService.signAsync).toHaveBeenCalledTimes(2);
      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { id: mockUser.id },
        data: { refreshToken: expect.any(String) },
      });
      expect(result).toEqual({
        user: mockUser,
        ...mockTokens,
      });
    });

    it('should throw error if user creation fails', async () => {
      const registerDto = {
        email: 'test@example.com',
        username: 'testuser',
        password: 'password123',
      };

      usersService.createUser.mockRejectedValue(new Error('User already exists'));

      await expect(service.register(registerDto)).rejects.toThrow('User already exists');
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockUser = {
        id: '1',
        email: loginDto.email,
        username: 'testuser',
        role: 'member' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockTokens = {
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
      };

      usersService.validateCredentials.mockResolvedValue(mockUser);
      jwtService.signAsync.mockResolvedValueOnce('access-token');
      jwtService.signAsync.mockResolvedValueOnce('refresh-token');
      (prismaService.user.update as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.login(loginDto.email, loginDto.password);

      expect(usersService.validateCredentials).toHaveBeenCalledWith(loginDto.email, loginDto.password);
      expect(jwtService.signAsync).toHaveBeenCalledTimes(2);
      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { id: mockUser.id },
        data: { refreshToken: expect.any(String) },
      });
      expect(result).toEqual({
        user: mockUser,
        ...mockTokens,
      });
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      usersService.validateCredentials.mockResolvedValue(null);

      await expect(service.login(loginDto.email, loginDto.password)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('refreshToken', () => {
    it('should refresh token successfully', async () => {
      const userId = '1';
      const refreshToken = 'old-token';
      const mockUser = {
        id: userId,
        email: 'test@example.com',
        username: 'testuser',
        role: 'member' as const,
        refreshToken: 'hashed-refresh-token',
        createdAt: new Date(),
        updatedAt: new Date(),
        passwordHash: 'hashed-password',
      };

      const mockTokens = {
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      };

      (prismaService.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      // Mock bcrypt.compare to return true
      jest.spyOn(require('bcryptjs'), 'compare').mockResolvedValue(true);
      jwtService.signAsync.mockResolvedValueOnce('new-access-token');
      jwtService.signAsync.mockResolvedValueOnce('new-refresh-token');
      (prismaService.user.update as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.refreshToken(userId, refreshToken);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { id: userId } });
      expect(jwtService.signAsync).toHaveBeenCalledTimes(2);
      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: { refreshToken: expect.any(String) },
      });
      expect(result).toEqual(mockTokens);
    });

    it('should throw UnauthorizedException for invalid token', async () => {
      const userId = '1';
      const refreshToken = 'invalid-token';

      (prismaService.user.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(service.refreshToken(userId, refreshToken)).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('logout', () => {
    it('should logout successfully', async () => {
      const userId = '1';
      const mockUser = {
        id: userId,
        email: 'test@example.com',
        username: 'testuser',
        role: 'member' as const,
        refreshToken: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        passwordHash: 'hashed-password',
      };

      (prismaService.user.update as jest.Mock).mockResolvedValue(mockUser);

      await service.logout(userId);

      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: { refreshToken: null },
      });
    });
  });
});
