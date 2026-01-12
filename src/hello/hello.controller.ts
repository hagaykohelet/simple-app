import { Controller, Get, Param } from '@nestjs/common';

@Controller('hello')
export class HelloController {
  @Get(':name')
  getHello(@Param('name') name: string): string {
    return `welcome ${name}`;
  }
}
