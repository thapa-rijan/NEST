import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, MinLength, IsOptional } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    example: 'example@gmail.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    example: 'password',
    required: false,
  })
  @IsOptional()
  @MinLength(6)
  password?: string;

  @ApiProperty({
    example: 'Nepal',
    required: false,
  })
  @IsOptional()
  name?: string;

  @ApiProperty({
    example: '9838383838',
    required: false,
  })
  @IsOptional()
  phoneNumber?: string;

  @ApiProperty({
    example: false,
    required: false,
  })
  @IsOptional()
  isSuperAdmin?: boolean;

  @ApiProperty({
    example: false,
    required: false,
  })
  @IsOptional()
  isAdmin?: boolean;

  @ApiProperty({
    example: false,
    required: false,
  })
  @IsOptional()
  isLeader?: boolean;

  @ApiProperty({
    example: false,
    required: false,
  })
  @IsOptional()
  user?: boolean;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The image file of the product (upload from device)',
    required: false,
  })
  @IsOptional()
  image?: string;
}
