import { Controller, Put, Param, Body, UseGuards } from '@nestjs/common';
import { UsersService, UserRole } from './users.service';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Put(':id/role')
  @UseGuards(AdminGuard)
  async updateUserRole(@Param('id') userId: string, @Body() body: { role: UserRole }) {
    return this.usersService.updateUserRole(userId, body.role);
  }
}
