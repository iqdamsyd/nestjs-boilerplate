import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Base } from './base.entity';

@Entity('documents')
export class Document extends Base {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  file_name: string;

  @Column({ type: 'int' })
  file_size: number;

  @Column({ type: 'varchar' })
  file_ext: string;

  @Column({ type: 'varchar', nullable: true })
  file_path?: string;

  file_url?: string;
}
