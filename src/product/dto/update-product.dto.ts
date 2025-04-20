import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProductDto {
  @ApiProperty({
    example: 'Product Name',
    description: 'The name of the product',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 100,
    description: 'The price of the product',
  })
  @IsNotEmpty()
  @Type(() => Number) // helps with transformation
  @IsNumber()
  price: number;

  @ApiProperty({
    example: 'Product Description',
    description: 'The description of the product',
  })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({
    example: 1,
    description: 'The quantity of the product',
  })
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  quantity: number;

  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'The image file of the product (upload from device)',
    required: false,
  })
  @IsOptional()
  image?: any;
}
