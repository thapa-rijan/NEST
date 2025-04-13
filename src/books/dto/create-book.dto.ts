import { IsString, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({ description: 'The title of the book' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'The author of the book' })
  @IsString()
  author: string;

  @ApiProperty({ description: 'The publisher of the book' })
  @IsString()
  publisher: string;

  @ApiPropertyOptional({ description: 'The ISBN of the book (optional)' })
  @IsString()
  @IsOptional()
  isbn?: string;

  @ApiPropertyOptional({
    description: 'A brief description of the book (optional)',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'Date when the book was published',
    type: String,
    example: '2024-05-01T00:00:00Z',
  })
  @IsDateString()
  @IsOptional()
  publishedAt?: Date;

  @ApiPropertyOptional({
    description: 'URL to the book cover image (optional)',
  })
  @IsString()
  @IsOptional()
  imageUrl?: string;
}
