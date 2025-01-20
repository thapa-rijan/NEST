import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    example: 'Product Name',
  })
  @IsNotEmpty()
  name: string;
  @ApiProperty({
    example: 100,
  })
  @IsNotEmpty()
  price: number;

  @ApiProperty({
    example: 'Product Description',
  })
  @IsNotEmpty()
  description: string;
  @ApiProperty({
    example: 1,
  })
  @IsNotEmpty()
  quantity: number;
}
