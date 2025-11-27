import { Module } from '@nestjs/common';
import { NinService } from './nin.service';
import { NinController } from './nin.controller';
import { ConfigModule } from '@nestjs/config';
import { SmsModule } from 'src/sms/sms.module';

@Module({
  imports: [ConfigModule, SmsModule],
  controllers: [NinController],
  providers: [NinService],
})
export class NinModule {}
