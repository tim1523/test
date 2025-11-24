import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { BalanceChange } from './entities/balance-change.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, BalanceChange])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
