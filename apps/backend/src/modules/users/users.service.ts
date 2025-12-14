import { Injectable, ConflictException, Logger } from '@nestjs/common';
import { PrismaService } from '../../core/prisma.service';
import { SecurityConfig } from '../../config/security.config';
import * as bcrypt from 'bcryptjs';

export type UserRole = 'member' | 'moderator' | 'administrator';

export interface User {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  role: UserRole;
  avatar?: string | null;
  bio?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  username?: string;
  password: string;
}

@Injectable()
export class UsersService {
  private readonly logger = new Logger('UsersService');

  constructor(private readonly prisma: PrismaService) {}

  async createUser(input: CreateUserInput): Promise<Omit<User, 'passwordHash'>> {
    const email = input.email.toLowerCase();
    const username = input.username ?? this.deriveUsernameFromEmail(email);

    this.logger.log(`Criando usuário com email: ${SecurityConfig.sanitizeLogMessage(email)}, username: ${SecurityConfig.sanitizeLogMessage(username)}`);
    try {
      const passwordHash = await bcrypt.hash(input.password, 10);

      const user = await this.prisma.user.create({
        data: {
          email,
          username,
          password: passwordHash,
          role: 'member',
        },
      });

      this.logger.log(`Usuário criado com sucesso: ${user.id}`);
      return {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role as UserRole,
        avatar: user.avatar,
        bio: user.bio,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    } catch (error: any) {
      if (error.code === 'P2002') {
        // Unique constraint violation
        if (error.meta?.target?.includes('email')) {
      this.logger.warn(`Tentativa de criar usuário com email duplicado: ${SecurityConfig.sanitizeLogMessage(email)}`);
      throw new ConflictException('E-mail já cadastrado');
        }
        if (error.meta?.target?.includes('username')) {
          this.logger.warn(`Tentativa de criar usuário com username duplicado: ${SecurityConfig.sanitizeLogMessage(username)}`);
          throw new ConflictException('Nome de usuário já cadastrado');
        }
      }
      this.logger.error(`Erro ao criar usuário com email: ${SecurityConfig.sanitizeLogMessage(email)}`, error.stack);
      throw error;
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    this.logger.debug(`Buscando usuário por email: ${SecurityConfig.sanitizeLogMessage(email)}`);
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      select: {
        id: true,
        email: true,
        username: true,
        password: true,
        role: true,
        avatar: true,
        bio: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      this.logger.debug(`Usuário não encontrado para email: ${SecurityConfig.sanitizeLogMessage(email)}`);
      return null;
    }

    this.logger.debug(`Usuário encontrado: ${user.id}`);
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      passwordHash: user.password,
      role: user.role as UserRole,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async validateCredentials(email: string, password: string): Promise<Omit<User, 'passwordHash'> | null> {
    this.logger.debug(`Validando credenciais para email: ${SecurityConfig.sanitizeLogMessage(email)}`);
    const user = await this.findByEmail(email);
    if (!user) {
      this.logger.debug(`Usuário não encontrado para validação de credenciais: ${SecurityConfig.sanitizeLogMessage(email)}`);
      return null;
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      this.logger.warn(`Senha inválida para email: ${SecurityConfig.sanitizeLogMessage(email)}`);
      return null;
    }
    this.logger.debug(`Credenciais válidas para usuário: ${user.id}`);
    const { passwordHash: _, ...safe } = user;
    return safe;
  }

  async updateUserRole(userId: string, role: UserRole): Promise<Omit<User, 'passwordHash'>> {
    this.logger.log(`Atualizando role do usuário ${userId} para ${role}`);
    try {
      const user = await this.prisma.user.update({
        where: { id: userId },
        data: { role },
      });

      this.logger.log(`Role do usuário ${userId} atualizada com sucesso`);
      return {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role as UserRole,
        avatar: user.avatar,
        bio: user.bio,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    } catch (error) {
      this.logger.error(`Erro ao atualizar role do usuário ${userId}`, (error as Error).stack);
      throw error;
    }
  }

  private deriveUsernameFromEmail(email: string): string {
    const at = email.indexOf('@');
    return at > 0 ? email.slice(0, at) : email;
  }
}
