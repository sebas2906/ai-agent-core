import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateChatbotDto } from './dto/create-chatbot.dto';
import { UpdateChatbotDto } from './dto/update-chatbot.dto';
import { SoftwareAgentService } from 'src/software-agent/software-agent.service';

@Injectable()
export class ChatbotService {


  constructor(private softwareAgent:SoftwareAgentService){}

  async create(createChatbotDto: CreateChatbotDto) {
    const { query, id } = createChatbotDto;
    const threadId = id ?? randomUUID();
    const response = await this.softwareAgent.call(query, threadId);
    return { threadId, response };
  }

  findAll() {
    return `This action returns all chatbot`;
  }

  findOne(id: number) {
    return `This action returns a #${id} chatbot`;
  }

  update(id: number, updateChatbotDto: UpdateChatbotDto) {
    return `This action updates a #${id} chatbot`;
  }

  remove(id: number) {
    return `This action removes a #${id} chatbot`;
  }
}
