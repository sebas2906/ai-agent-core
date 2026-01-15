import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Recaptcha } from '@nestlab/google-recaptcha';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Recaptcha()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
