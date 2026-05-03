import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  constructor() {}

  @Get()
  getHello(): { message: string, status: number } {
    return {
      status: 200, message: 'Hello World!',
    }
  }
}
