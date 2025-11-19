import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DailyRecord, DailyRecordSchema } from './daily-records.schema';
import { DailyRecordsService } from './daily-records.service';
import { DailyRecordsController } from './daily-records.controller';
import { Flock, FlockSchema } from '../flocks/flocks.schema';


@Module({
  imports: [
    MongooseModule.forFeature([{ name: DailyRecord.name, schema: DailyRecordSchema }]),
    MongooseModule.forFeature([{ name: Flock.name, schema: FlockSchema }]),
  ],
  providers: [DailyRecordsService],
  controllers: [DailyRecordsController]
})
export class DailyRecordsModule { }