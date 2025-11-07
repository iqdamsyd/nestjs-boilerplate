import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PaginationFilterDto {
  @ApiProperty({ type: 'integer', required: false, default: 1 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  page: number;

  @ApiProperty({ type: 'integer', required: false, default: 10 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsNumber()
  page_size: number;

  @ApiProperty({ type: 'string', required: false, default: 'created_at' })
  @IsOptional()
  @IsString()
  order_by: string;

  @ApiProperty({ type: 'string', required: false, default: 'desc' })
  @IsOptional()
  @IsString()
  order_type: string;

  @ApiProperty({ type: 'string', required: false })
  @IsOptional()
  @IsString()
  filter?: string;

  @ApiProperty({ type: 'string', required: false })
  @IsOptional()
  @IsString()
  search?: string;
}
