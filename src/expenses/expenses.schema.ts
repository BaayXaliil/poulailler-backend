import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';


export type ExpenseDocument = Expense & Document;


@Schema({ timestamps: true })
export class Expense {
    @Prop({ required: true })
    type: string; // Aliment, Medicament, Vente, Autre


    @Prop({ required: true })
    amount: number;


    @Prop({ default: Date.now })
    date: Date;


    @Prop()
    description?: string;


    @Prop({ type: Types.ObjectId, ref: 'Flock' })
    relatedFlock?: Types.ObjectId;


    @Prop({ default: 'expense' })
    kind?: 'expense' | 'income';
}


export const ExpenseSchema = SchemaFactory.createForClass(Expense);


// Index pour accélérer les recherches par relatedFlock et date
ExpenseSchema.index({ relatedFlock: 1, date: -1 });