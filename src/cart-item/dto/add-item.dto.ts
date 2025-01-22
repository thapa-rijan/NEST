// src/cart-item/dto/create-cart-item.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class CreateCartItemDto {
  @ApiProperty({
    description: 'The ID of the product to add to the cart',
    type: Number,
  })
  @IsInt()
  @IsPositive()
  productId: number;
}
