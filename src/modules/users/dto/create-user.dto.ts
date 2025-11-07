import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ type: 'string', example: 'John Doe' })
  @IsString()
  full_name: string;

  @ApiProperty({ type: 'string', example: 'johndoe@mail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ type: 'string', example: 'securePass123!' })
  @IsString()
  password: string;
}
