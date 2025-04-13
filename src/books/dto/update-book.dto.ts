import { IsString, IsOptional, IsDateString } from 'class-validator';

export class UpdateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsString()
  publisher: string;

  @IsString()
  @IsOptional()
  isbn?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  @IsOptional()
  publishedAt?: Date;

  @IsString()
  @IsOptional()
  imageUrl?: string;
}
