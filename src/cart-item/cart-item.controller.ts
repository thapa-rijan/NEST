import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  Request,
  UseGuards,
} from '@nestjs/common';
import { CartItemService } from './cart-item.service';
import { CartItem } from '@prisma/client';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CreateCartItemDto } from './dto/add-item.dto';
import { JwtAuthGuard } from 'src/auth/juth-auth.guard';

@ApiTags('Cart Items')
@Controller('cart-item')
export class CartItemController {
  constructor(private readonly cartService: CartItemService) {}
  @ApiBearerAuth('Authorization')
  @Get('user')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all cart items for a user' })
  @ApiResponse({
    status: 200,
    description: 'The list of cart items',
  })
  async getCartItems(@Request() req: any): Promise<{ cartItems: CartItem[] }> {
    const userId = req?.user?.userId;
    const cartItems = await this.cartService.getCartItems(userId);
    return { cartItems };
  }

  //add to cart

  @Post('/:userId/add')
  @ApiOperation({ summary: 'Add a product to the cart' })
  @ApiParam({
    name: 'userId',
    type: 'number',
    description: 'The ID of the user',
  })
  @ApiBody({
    description: 'Product and quantity to add to the cart',
    type: CreateCartItemDto,
  })
  @ApiResponse({
    status: 201,
    description: 'The product has been added to the cart successfully',
  })
  async addToCart(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() createCartItemDto: CreateCartItemDto,
  ): Promise<CartItem> {
    return this.cartService.addToCart(userId, createCartItemDto.productId);
  }

  //increment cart item
  @ApiBearerAuth('Authorization')
  @Patch('increment/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Increment Cart Item' })
  @ApiParam({ name: 'id', description: 'ID of the cart item to increment' })
  async incrementCartItem(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CartItem> {
    return this.cartService.incrementCartItem(id);
  }

  //decremnet cart item
  @ApiBearerAuth('Authorization')
  @Patch('decrement/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Decremnet Cart Item' })
  @ApiParam({ name: 'id', description: 'ID of the cart item to decrement' })
  async decrementCartItem(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CartItem> {
    return this.cartService.decremnetCartItem(id);
  }

  //delete cart item
  @Delete('/:userId/:id')
  @ApiParam({
    name: 'userId',
    type: 'number',
    description: 'The ID of the user',
  })
  @ApiOperation({ summary: 'Delete cart Item' })
  @ApiResponse({
    status: 200,
    description: 'Cart item delete successfully',
  })
  async deleteCartItem(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    console.log(req);
    return await this.cartService.deleteCartItem(id);
  }
}
