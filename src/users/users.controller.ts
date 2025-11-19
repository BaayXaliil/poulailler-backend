import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Post('register')
    async register(@Body() dto: CreateUserDto) {
        const user = await this.usersService.create(dto);
        const { password, ...rest } = user.toObject();
        return rest;
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    async list() {
        return this.usersService.findAll();
    }
}
