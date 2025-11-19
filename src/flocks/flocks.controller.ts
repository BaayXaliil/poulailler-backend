import { Controller, Post, Body, Get, Param, Patch, Delete, UseGuards, Req } from '@nestjs/common';
import { FlocksService } from './flocks.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('flocks')
export class FlocksController {
    constructor(private service: FlocksService) { }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() body: any, @Req() req: any) {
        const owner = req.user?.userId;
        return this.service.create({ ...body, owner });
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(@Req() req: any) {
        return this.service.findAll(req.user?.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.service.update(id, body);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }
}
