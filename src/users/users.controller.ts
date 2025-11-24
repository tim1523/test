import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { DeductBalanceDto } from './dto/deduct-balance.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id/balance')
  getBalance(@Param('id', ParseIntPipe) userId: number) {
    return this.usersService.getBalance(userId);
  }

  @Post(':id/debit')
  deduct(
    @Param('id', ParseIntPipe) userId: number,
    @Body() dto: DeductBalanceDto,
  ) {
    return this.usersService.deductBalance(userId, dto);
  }
}
