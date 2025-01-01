import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    example: 'Jhon Doe',
  })
  @IsOptional()
  @IsString()
  username?: string;
  @ApiProperty({
    example: 'example@gmail.com',
  })
  @IsOptional()
  @IsEmail()
  email?: string;
  @ApiProperty({
    example: 'password',
  })
  @IsOptional()
  @IsString()
  password?: string;
}
