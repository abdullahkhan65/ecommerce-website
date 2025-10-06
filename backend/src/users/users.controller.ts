import { Controller, Get, Put, Body, UseGuards, Request, Param, Post, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('me')
  async getProfile(@Request() req) {
    const user = await this.usersService.findById(req.user.userId);
    const { password, refreshToken, ...result } = user.toObject();
    return result;
  }

  @Put('me')
  async updateProfile(@Request() req, @Body() updateData: any) {
    const user = await this.usersService.update(req.user.userId, updateData);
    const { password, refreshToken, ...result } = user.toObject();
    return result;
  }

  @Post('me/addresses')
  async addAddress(@Request() req, @Body() address: any) {
    const user = await this.usersService.addAddress(req.user.userId, address);
    const { password, refreshToken, ...result } = user.toObject();
    return result;
  }

  @Delete('me/addresses/:index')
  async removeAddress(@Request() req, @Param('index') index: string) {
    const user = await this.usersService.removeAddress(
      req.user.userId,
      parseInt(index),
    );
    const { password, refreshToken, ...result } = user.toObject();
    return result;
  }
}
