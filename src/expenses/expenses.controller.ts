import { Controller, Post, Body, Get, Param, Patch, Delete, Query, UseGuards } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';


@Controller('expenses')
export class ExpensesController {
    constructor(private service: ExpensesService) { }


    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() dto: CreateExpenseDto) {
        return this.service.create(dto);
    }


    @UseGuards(JwtAuthGuard)
    @Get()
    findAll(
        @Query('flockId') flockId?: string,
        @Query('from') from?: string,
        @Query('to') to?: string,
        @Query('kind') kind?: string
    ) {
        const filter: any = {};
        if (flockId) filter.flockId = flockId;
        if (from) filter.from = new Date(from);
        if (to) filter.to = new Date(to);
        if (kind) filter.kind = kind;
        return this.service.findAll(filter);
    }
    @UseGuards(JwtAuthGuard)
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }
    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateExpenseDto) {
        return this.service.update(id, dto);
    }
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.service.remove(id);
    }
}