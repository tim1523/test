import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { DeductBalanceDto } from './dto/deduct-balance.dto';
import { BalanceAction, BalanceChange } from './entities/balance-change.entity';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  async getBalance(userId: number) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User ${userId} not found`);
    }

    return { userId, balance: user.balance };
  }

  async deductBalance(userId: number, dto: DeductBalanceDto) {
    const result = await this.dataSource.transaction(async (manager) => {
      const user = await manager.findOne(User, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!user) {
        throw new NotFoundException(`User ${userId} not found`);
      }

      if (user.balance < dto.amount) {
        throw new BadRequestException('Insufficient balance');
      }

      const change = manager.create(BalanceChange, {
        user,
        action: BalanceAction.DEBIT,
        amount: dto.amount,
      });
      await manager.save(change);

      const aggregated = await manager
        .createQueryBuilder(BalanceChange, 'history')
        .select(
          `COALESCE(SUM(CASE WHEN history.action = :credit THEN history.amount ELSE -history.amount END), 0)`,
          'balance',
        )
        .where('history.user_id = :userId', { userId })
        .setParameters({ credit: BalanceAction.CREDIT })
        .getRawOne<{ balance: string }>();

      user.balance = Number(aggregated?.balance ?? 0);
      await manager.save(user);

      return { user, change };
    });

    return {
      userId,
      balance: result.user.balance,
      lastChange: {
        id: result.change.id,
        action: result.change.action,
        amount: result.change.amount,
        occurredAt: result.change.occurredAt,
      },
    };
  }
}
