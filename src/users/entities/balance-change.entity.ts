import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
} from 'typeorm';
import { User } from './user.entity';
import { numericColumnTransformer } from '../../common/transformers/numeric.transformer';

export enum BalanceAction {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
}

@Entity('payment_history')
export class BalanceChange {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.changes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @RelationId((change: BalanceChange) => change.user)
  userId: number;

  @Column({
    type: 'enum',
    enum: BalanceAction,
    enumName: 'balance_action_enum',
    default: BalanceAction.DEBIT,
  })
  action: BalanceAction;

  @Column('numeric', {
    precision: 12,
    scale: 2,
    transformer: numericColumnTransformer,
  })
  amount: number;

  @CreateDateColumn({ name: 'ts' })
  occurredAt: Date;
}
