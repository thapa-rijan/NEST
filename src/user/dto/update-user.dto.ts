import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    example: 'example@gmail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password',
  })
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({
    example: 'Nepal',
  })
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: '9838383838',
  })
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({
    example: false,
  })
  @IsOptional()
  isSuperAdmin?: boolean;

  @ApiProperty({
    example: false,
  })
  @IsOptional()
  isAdmin?: boolean;

  @IsOptional()
  isLeader?: boolean;

  @ApiProperty({
    example: false,
  })
  @IsOptional()
  user?: boolean;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The image file of the product (upload from device)',
  })
  @IsOptional()
  image: string;
}
