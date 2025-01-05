import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail, IsBoolean } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({
    example: 'Jhon Doe',
    description: "The user's name",
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: 'example@gmail.com',
    description: 'The user email address',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    example: 'password',
    description: 'The user password',
    required: false,
  })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiProperty({
    example: true,
    description: 'Indicates if the user has admin rights',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  is_Admin?: boolean;

  @ApiProperty({
    example: true,
    description: 'Indicates if the user is a leader',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  is_Leader?: boolean;

  @ApiProperty({
    example: false,
    description: 'Indicates if the user is a co-leader',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  is_CoLeader?: boolean;

  @ApiProperty({
    example: 'Ward 5',
    description: "The user's ward location",
    required: false,
  })
  @IsOptional()
  @IsString()
  ward: number; // Marked as optional and string
}
