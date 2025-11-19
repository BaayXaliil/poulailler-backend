import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DailyRecord, DailyRecordDocument } from './daily-records.schema';
import { CreateDailyRecordDto } from './dto/create-daily-record.dto';
import { UpdateDailyRecordDto } from './dto/update-daily-record.dto';
import { Flock, FlockDocument } from '../flocks/flocks.schema';

@Injectable()
export class DailyRecordsService {
    constructor(
        @InjectModel(DailyRecord.name) private dailyModel: Model<DailyRecordDocument>,
        @InjectModel(Flock.name) private flockModel: Model<FlockDocument>,
    ) { }

    // Normalise une date à 00:00:00 UTC
    private normalizeToDayStart(dateInput: string | Date) {
        const d = new Date(dateInput);
        return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    }

    // Vérifie que l'utilisateur est owner du flock
    private async assertOwner(flockId: string, userId: string) {
        const flock = await this.flockModel.findById(flockId).exec();
        if (!flock) throw new NotFoundException('Flock not found');
        if (!flock.owner || flock.owner.toString() !== userId) {
            throw new ForbiddenException('Access denied: not owner of the flock');
        }
        return flock;
    }

    async create(dto: CreateDailyRecordDto, userId: string) {
        await this.assertOwner(dto.flockId, userId);
        const date = this.normalizeToDayStart(dto.date);


        try {
            const rec = new this.dailyModel({ ...dto, date });
            return await rec.save();
        } catch (err: any) {
            if (err?.code === 11000) {
                throw new BadRequestException('A record for this flock and date already exists');
            }
            throw err;
        }
    }

    // filter: { flockId?, from?, to?, page?, limit? }
    async findAll(filter: any = {}, userId?: string) {
        const q: any = {};
        if (filter.flockId) {
            // si userId fourni, vérifier owner
            if (userId) await this.assertOwner(filter.flockId, userId);
            q.flockId = filter.flockId;
        }
        if (filter.from || filter.to) q.date = {};
        if (filter.from) q.date.$gte = this.normalizeToDayStart(filter.from);
        if (filter.to) q.date.$lte = this.normalizeToDayStart(filter.to);


        const page = Math.max(1, parseInt(filter.page?.toString() || '1'));
        const limit = Math.max(1, Math.min(100, parseInt(filter.limit?.toString() || '20')));
        const skip = (page - 1) * limit;


        const [items, total] = await Promise.all([
            this.dailyModel.find(q).sort({ date: -1 }).skip(skip).limit(limit).exec(),
            this.dailyModel.countDocuments(q).exec(),
        ]);


        return { items, total, page, limit };
    }

    async findOne(id: string, userId?: string) {
        const r = await this.dailyModel.findById(id).exec();
        if (!r) throw new NotFoundException('Daily record not found');
        if (userId) {
            // vérifier owner du flock lié
            await this.assertOwner(r.flockId.toString(), userId);
        }
        return r;
    }


    async update(id: string, dto: UpdateDailyRecordDto, userId: string) {
        const existing = await this.dailyModel.findById(id).exec();
        if (!existing) throw new NotFoundException('Daily record not found');
        await this.assertOwner(existing.flockId.toString(), userId);


        const payload: any = { ...dto };
        if (payload.date) payload.date = this.normalizeToDayStart(payload.date);


        try {
            const updated = await this.dailyModel.findByIdAndUpdate(id, payload, { new: true }).exec();
            return updated;
        } catch (err: any) {
            if (err?.code === 11000) {
                throw new BadRequestException('Update would create a duplicate record for this flock and date');
            }
            throw err;
        }
    }

    async remove(id: string, userId: string) {
        const existing = await this.dailyModel.findById(id).exec();
        if (!existing) throw new NotFoundException('Daily record not found');
        await this.assertOwner(existing.flockId.toString(), userId);
        await this.dailyModel.findByIdAndDelete(id).exec();
        return { deleted: true };
    }
}