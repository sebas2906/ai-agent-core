import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { CreateChatbotDto } from './dto/create-chatbot.dto';
import { Recaptcha, RecaptchaResult, RecaptchaVerificationResult } from '@nestlab/google-recaptcha';

@Controller('chatbot')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) { }

  @Recaptcha({ response: req => req.body['g-recaptcha-response'] })
  @Post('chat')
  async chat(@Body() createChatbotDto: CreateChatbotDto) {/* @RecaptchaResult() recaptchaResult: RecaptchaVerificationResult */
    //  console.log(recaptchaResult, createChatbotDto)
    return this.chatbotService.create(createChatbotDto);
  }

  /*  @Get()
   findAll() {
     return this.chatbotService.findAll();
   }
 
   @Get(':id')
   findOne(@Param('id') id: string) {
     return this.chatbotService.findOne(+id);
   }
 
   @Patch(':id')
   update(@Param('id') id: string, @Body() updateChatbotDto: UpdateChatbotDto) {
     return this.chatbotService.update(+id, updateChatbotDto);
   }
 
   @Delete(':id')
   remove(@Param('id') id: string) {
     return this.chatbotService.remove(+id);
   } */
}
