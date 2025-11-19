import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Flock, FlockDocument } from './flocks.schema';

@Injectable()
export class FlocksService {
    constructor(@InjectModel(Flock.name) private flockModel: Model<FlockDocument>) { }

    create(data: Partial<Flock>) {
        const f = new this.flockModel(data);
        return f.save();
    }

    findAll(ownerId?: string) {
        const q = ownerId ? { owner: ownerId } : {};
        return this.flockModel.find(q).exec();
    }

    async findOne(id: string) {
        const f = await this.flockModel.findById(id).exec();
        if (!f) throw new NotFoundException('Flock not found');
        return f;
    }

    async update(id: string, data: Partial<Flock>) {
        const f = await this.flockModel.findByIdAndUpdate(id, data, { new: true }).exec();
        if (!f) throw new NotFoundException('Flock not found');
        return f;
    }

    async remove(id: string) {
        const f = await this.flockModel.findByIdAndDelete(id).exec();
        if (!f) throw new NotFoundException('Flock not found');
        return { deleted: true };
    }
}
