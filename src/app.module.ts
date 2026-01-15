import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BusinessModule } from './business/business.module';
import { ConfigModule } from '@nestjs/config';
import { ChatbotModule } from './chatbot/chatbot.module';
import { DatabaseModule } from './database/database.module';
import { GoogleRecaptchaModule } from '@nestlab/google-recaptcha';

@Module({
  imports: [ConfigModule.forRoot(), BusinessModule, ChatbotModule, DatabaseModule,
  GoogleRecaptchaModule.forRoot({
    secretKey: process.env.SERVER_RECAPTCHA,
    response: req => req.headers.recaptcha,
  })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
