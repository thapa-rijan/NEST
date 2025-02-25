import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, MinLength, IsOptional, ValidateIf } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @ApiProperty({
    example: 'example@gmail.com',
  })
  @IsEmail()
  @ValidateIf((o) => o.email !== undefined) // Validate email only if provided
  email?: string;

  @IsOptional()
  @ApiProperty({
    example: 'password',
  })
  @MinLength(6)
  @ValidateIf((o) => o.password !== undefined) // Validate password only if provided
  password?: string;

  @IsOptional()
  @ApiProperty({
    example: 'Nepal',
  })
  name?: string;

  @IsOptional()
  @ApiProperty({
    example: '9838383838',
  })
  phoneNumber?: string;

  @IsOptional()
  @ApiProperty({
    example: false,
  })
  isSuperAdmin?: boolean;

  @IsOptional()
  @ApiProperty({
    example: false,
  })
  isAdmin?: boolean;

  @IsOptional()
  @ApiProperty({
    example: false,
  })
  isLeader?: boolean;

  @IsOptional()
  @ApiProperty({
    example: false,
  })
  user?: boolean;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The image file of the product (upload from device)',
  })
  image?: string; // If this is a file, consider using a file upload handling system like @nestjs/platform-express
}
