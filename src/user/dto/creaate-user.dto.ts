// create-user.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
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
    example: '1',
  })
  @IsNotEmpty()
  ward: number;

  @ApiProperty({
    example: 'false',
  })
  @IsNotEmpty()
  is_Admin: boolean;

  @ApiProperty({
    example: 'false',
  })
  @IsNotEmpty()
  is_Leader: boolean;

  @ApiProperty({
    example: 'false',
  })
  @IsNotEmpty()
  is_CoLeader: boolean;
}
