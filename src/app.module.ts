import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FlocksModule } from './flocks/flocks.module';
import { DailyRecordsModule } from './daily-records/daily-records.module';
import { ExpensesModule } from './expenses/expenses.module';
import { MongooseModule } from '@nestjs/mongoose';
import { MONGODB_URI } from './common/config/config';

@Module({
  imports: [AuthModule, UsersModule, FlocksModule, DailyRecordsModule, ExpensesModule,
    MongooseModule.forRoot(MONGODB_URI || 'mongodb://localhost:27017/poulailler'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
