import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Expense, ExpenseDocument } from './expenses.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';


@Injectable()
export class ExpensesService {
    constructor(@InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>) { }


    create(dto: CreateExpenseDto) {
        const payload: any = { ...dto };
        if (payload.date) payload.date = new Date(payload.date);
        const e = new this.expenseModel(payload);
        return e.save();
    }


    findAll(filter?: { flockId?: string; from?: Date; to?: Date; kind?: string }) {
        const q: any = {};
        if (filter?.flockId) q.relatedFlock = filter.flockId;
        if (filter?.kind) q.kind = filter.kind;
        if (filter?.from || filter?.to) q.date = {};
        if (filter?.from) q.date.$gte = filter.from;
        if (filter?.to) q.date.$lte = filter.to;
        return this.expenseModel.find(q).sort({ date: -1 }).exec();
    }


    async findOne(id: string) {
        const r = await this.expenseModel.findById(id).exec();
        if (!r) throw new NotFoundException('Expense not found');
        return r;
    }


    async update(id: string, dto: UpdateExpenseDto) {
        const payload: any = { ...dto };
        if (payload.date) payload.date = new Date(payload.date);
        const updated = await this.expenseModel.findByIdAndUpdate(id, payload, { new: true }).exec();
        if (!updated) throw new NotFoundException('Expense not found');
        return updated;
    }


    async remove(id: string) {
        const deleted = await this.expenseModel.findByIdAndDelete(id).exec();
        if (!deleted) throw new NotFoundException('Expense not found');
        return { deleted: true };
    }
}