import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  Query,
} from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import {
  UploadDocumentBulkDto,
  UploadDocumentDto,
} from './dto/upload-document.dto';
import { PaginationFilterDto } from 'src/common/dto/pagination-filter.dto';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadDocumentDto })
  async uploadDocument(@UploadedFile() file: Express.Multer.File) {
    return await this.documentsService.uploadDocument(file);
  }

  @Post('/bulk')
  @UseInterceptors(FilesInterceptor('files'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadDocumentBulkDto })
  async uploadBulk(@UploadedFiles() files: Array<Express.Multer.File>) {
    return await this.documentsService.uploadBulk(files);
  }

  @Get()
  findAll(@Query() queryParams: PaginationFilterDto) {
    return this.documentsService.findAll(queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.documentsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.documentsService.remove(id);
  }
}
