import { IsDateString, IsMongoId, IsNumber, IsOptional, Min } from 'class-validator';


export class CreateDailyRecordDto {
    @IsMongoId()
    flockId: string;


    @IsDateString()
    date: string; // ISO date (yyyy-mm-dd...)


    @IsNumber()
    @Min(0)
    eggs: number;


    @IsNumber()
    @Min(0)
    mortality: number;


    @IsNumber()
    @Min(0)
    foodConsumedKg: number;


    @IsOptional()
    notes?: string;
}