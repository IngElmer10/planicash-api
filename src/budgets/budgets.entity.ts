import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Account } from '../accounts/accounts.entity';
import { Category } from '../categories/categories.entity';

@Entity()
export class Budget {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @Column()
  description: string;

  @Column()
  start_date: Date;

  @Column()
  end_date: Date;

  @Column()
  idAccount: number;

  @Column({ nullable: true })
  idCategory: number;

  @ManyToOne(() => Account, (account) => account.budgets)
  @JoinColumn({ name: 'idAccount' })
  account: Account;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'idCategory' })
  category: Category;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
