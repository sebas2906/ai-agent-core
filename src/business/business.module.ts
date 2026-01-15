import { Module } from '@nestjs/common';
import { BusinessService } from './business.service';
import { BusinessController } from './business.controller';
import { SoftwareBusinessDbService } from 'src/software-business-db/software-business-db.service';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [BusinessController],
  providers: [BusinessService, SoftwareBusinessDbService],
  imports:[DatabaseModule]
})
export class BusinessModule {}
