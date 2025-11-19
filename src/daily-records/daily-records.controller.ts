import { Controller, Post, Body, Get, Param, Patch, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { DailyRecordsService } from './daily-records.service';
import { CreateDailyRecordDto } from './dto/create-daily-record.dto';
import { UpdateDailyRecordDto } from './dto/update-daily-record.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';


@Controller('daily-records')
export class DailyRecordsController {
    constructor(private service: DailyRecordsService) { }


    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() dto: CreateDailyRecordDto, @Req() req: any) {
        return this.service.create(dto, req.user.userId);
    }


    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(
        @Query('flockId') flockId?: string,
        @Query('from') from?: string,
        @Query('to') to?: string,
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Req() req?: any,
    ) {
        const filter: any = { flockId, from, to, page, limit };
        return this.service.findAll(filter, req.user?.userId);
    }


    @UseGuards(JwtAuthGuard)
    @Get(':id')
    findOne(@Param('id') id: string, @Req() req: any) {
        return this.service.findOne(id, req.user.userId);
    }


    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateDailyRecordDto, @Req() req: any) {
        return this.service.update(id, dto, req.user.userId);
    }


    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string, @Req() req: any) {
        return this.service.remove(id, req.user.userId);
    }
}