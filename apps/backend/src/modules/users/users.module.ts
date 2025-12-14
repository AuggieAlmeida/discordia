import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaService } from '../../core/prisma.service';
import { TokenBlacklistService } from '../../common/services/token-blacklist.service';
import { AdminGuard } from '../../common/guards/admin.guard';

@Module({
  providers: [UsersService, PrismaService, TokenBlacklistService, AdminGuard],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
