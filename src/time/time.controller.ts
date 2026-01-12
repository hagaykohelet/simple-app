import { Controller, Get } from '@nestjs/common';

@Controller('time')
export class TimeController {
  @Get()
  getBuiltinModule(): string {
    return new Date().toDateString();
  }
}
