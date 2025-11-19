import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';


export type DailyRecordDocument = DailyRecord & Document;


@Schema({ timestamps: true })
export class DailyRecord {
    @Prop({ type: Types.ObjectId, ref: 'Flock', required: true })
    flockId: Types.ObjectId;


    @Prop({ required: true })
    date: Date;


    @Prop({ default: 0 })
    eggs: number;


    @Prop({ default: 0 })
    mortality: number;


    @Prop({ default: 0 })
    foodConsumedKg: number;


    @Prop()
    notes?: string;
}


export const DailyRecordSchema = SchemaFactory.createForClass(DailyRecord);
DailyRecordSchema.index({ flockId: 1, date: 1 }, { unique: true });