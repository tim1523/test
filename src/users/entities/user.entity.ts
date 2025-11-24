import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BalanceChange } from './balance-change.entity';
import { numericColumnTransformer } from '../../common/transformers/numeric.transformer';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('numeric', {
    precision: 12,
    scale: 2,
    default: 0,
    transformer: numericColumnTransformer,
  })
  balance: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @OneToMany(() => BalanceChange, (change) => change.user)
  changes: BalanceChange[];
}
