import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Flock, FlockSchema } from './flocks.schema';
import { FlocksService } from './flocks.service';
import { FlocksController } from './flocks.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Flock.name, schema: FlockSchema }])],
  providers: [FlocksService],
  controllers: [FlocksController]
})
export class FlocksModule {}
