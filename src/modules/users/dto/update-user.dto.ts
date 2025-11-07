import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({ type: 'string', example: 'John Doe' })
  @IsOptional()
  @IsString()
  full_name?: string | undefined;

  @ApiProperty({ type: 'string', example: 'johndoe@mail.com' })
  @IsOptional()
  @IsEmail()
  email?: string | undefined;
}
