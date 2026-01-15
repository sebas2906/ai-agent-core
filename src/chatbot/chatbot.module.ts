import { Module } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { ChatbotController } from './chatbot.controller';
import { SoftwareAgentService } from 'src/software-agent/software-agent.service';
import { DatabaseModule } from 'src/database/database.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  controllers: [ChatbotController],
  providers: [ChatbotService, SoftwareAgentService],
  imports:[DatabaseModule, HttpModule]
})
export class ChatbotModule {}
