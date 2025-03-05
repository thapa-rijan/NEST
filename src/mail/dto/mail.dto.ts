import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class SendEmailDto {
  @ApiProperty({
    description: 'The email address of the recipient',
    example: 'recipient@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'The subject of the email',
    example: 'Important Update',
  })
  @IsString()
  subject: string;

  @ApiProperty({
    description: 'The body content of the email',
    example: 'This is the email content.',
  })
  @IsString()
  body: string;
}
