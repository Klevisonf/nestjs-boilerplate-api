import { Controller, Get, Param, Patch, Query } from '@nestjs/common';

interface QueryPayload {
  filter: string;
  limit: number;
}

@Controller('user')
export class UserController {
  @Get()
  findAll(@Query() query: QueryPayload): any {
    return query.filter;
  }

  @Patch(':id')
  update(@Param() id: string): any {
    return `meu id é ${id}`;
  }
}
