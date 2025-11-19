import { IsDateString, IsMongoId, IsNumber, IsOptional, IsString, Min } from 'class-validator';


export class CreateExpenseDto {
    @IsString()
    type: string;


    @IsNumber()
    @Min(0)
    amount: number;


    @IsOptional()
    @IsDateString()
    date?: string;


    @IsOptional()
    @IsString()
    description?: string;


    @IsOptional()
    @IsMongoId()
    relatedFlock?: string;


    @IsOptional()
    @IsString()
    kind?: 'expense' | 'income';
}