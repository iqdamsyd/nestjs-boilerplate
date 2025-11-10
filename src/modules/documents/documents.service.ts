import { Injectable } from '@nestjs/common';
import { Document } from '../../entities/document.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { PaginationFilterDto } from 'src/common/dto/pagination-filter.dto';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private repository: Repository<Document>,
  ) {}

  async uploadDocument(file: Express.Multer.File) {
    const document = this.repository.create({
      file_name: file.originalname,
      file_size: file.size,
      file_ext: file.mimetype,
    });

    return await this.repository.save(document);
  }

  async uploadBulk(files: Express.Multer.File[]) {
    const documents = files.map((file) =>
      this.repository.create({
        file_name: file.originalname,
        file_size: file.size,
        file_ext: file.mimetype,
      }),
    );

    return await this.repository.save(documents);
  }

  async findAll(dto: PaginationFilterDto) {
    let filterOptions: FindOptionsWhere<Document> = {};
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

  async remove(id: string) {
    await this.repository.delete({ id });
    return '';
  }
}
