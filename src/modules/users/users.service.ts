import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { FindOptionsWhere, Repository } from 'typeorm';
import { PaginationFilterDto } from 'src/common/dto/pagination-filter.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto) {
    const user = this.repository.create({
      full_name: dto.full_name,
      email: dto.email,
      password: dto.password,
    });

    return await this.repository.save(user);
  }

  async findAll(dto: PaginationFilterDto) {
    let filterOptions: FindOptionsWhere<User> = {};
    if (dto.filter && dto.search) {
      filterOptions = {
        [`${dto.filter}`]: dto.search,
      };
    }

    const [data, count] = await this.repository.findAndCount({
      where: filterOptions,
      order: { [`${dto.order_by}`]: dto.order_type },
      skip: (dto.page - 1) * dto.page_size,
      take: dto.page_size,
    });

    const meta = {
      page: dto.page,
      page_size: dto.page_size,
      total: count,
      total_pages: Math.ceil(count / dto.page_size),
    };

    return { data, meta };
  }

  async findOne(id: string) {
    return await this.repository.findOneBy({ id });
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.repository.update({ id }, dto);
    return await this.repository.findOneBy({ id });
  }

  async remove(id: string) {
    await this.repository.softDelete({ id });
    return '';
  }
}
