import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FlockDocument = Flock & Document;

@Schema({ timestamps: true })
export class Flock {
    @Prop({ required: true })
    name: string;

    @Prop()
    breed?: string;

    @Prop({ required: true })
    startDate: Date;

    @Prop({ required: true })
    initialCount: number;

    @Prop({ default: 0 })
    currentCount: number;

    @Prop()
    notes?: string;

    @Prop({ type: Types.ObjectId, ref: 'User' })
    owner?: Types.ObjectId;
}

export const FlockSchema = SchemaFactory.createForClass(Flock);
