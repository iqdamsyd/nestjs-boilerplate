import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseDto } from './base.entity';

@Entity()
export class User extends BaseDto {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  full_name: string;

  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'varchar' })
  password: string;
}
