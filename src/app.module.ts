import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { NinModule } from './nin/nin.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { SmsModule } from './sms/sms.module';
import configuration from './config/configuration';

@Module({
  imports: [
    AuthModule,
    NinModule,
    DatabaseModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['src/config/.env.development.local'],
      load: [configuration],
    }),
    SmsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
