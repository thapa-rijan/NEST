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
  HttpStatus,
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
  async getCartItems(@Request() req: any) {
    const userId = req?.user?.userId;
    const cartItems = await this.cartService.getCartItems(userId);
    return {
      status: HttpStatus.OK,
      cartItems,
    };
  }

  @ApiBearerAuth('Authorization')
  @Post('/add')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Add a product to the cart' })
  @ApiBody({
    description: 'Product and quantity to add to the cart',
    type: CreateCartItemDto,
  })
  @ApiResponse({
    status: 201,
    description: 'The product has been added to the cart successfully',
  })
  async addToCart(
    @Body() createCartItemDto: CreateCartItemDto,
    @Request() req: any,
  ) {
    const userId = req?.user?.userId;
    const addedItem = await this.cartService.addToCart(
      userId,
      createCartItemDto.productId,
    );
    return {
      status: HttpStatus.CREATED,
      message: 'Product added to cart successfully',
      data: addedItem,
    };
  }

  @ApiBearerAuth('Authorization')
  @Patch('decrement/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Decrement Cart Item' })
  @ApiParam({ name: 'id', description: 'ID of the cart item to decrement' })
  async decrementCartItem(@Param('id', ParseIntPipe) id: number) {
    const updatedItem = await this.cartService.decremnetCartItem(id);
    return {
      status: HttpStatus.OK,
      message: 'Cart item decremented',
      data: updatedItem,
    };
  }

  @ApiBearerAuth('Authorization')
  @Patch('increment/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Increment Cart Item' })
  @ApiParam({ name: 'id', description: 'ID of the cart item to increment' })
  async incrementCartItem(@Param('id', ParseIntPipe) id: number) {
    const updatedItem = await this.cartService.incrementCartItem(id);
    return {
      status: HttpStatus.OK,
      message: 'Cart item incremented',
      data: updatedItem,
    };
  }

  @Delete('/:id')
  @ApiParam({
    name: 'id',
    type: 'number',
    description: 'The ID of the cart item',
  })
  @ApiOperation({ summary: 'Delete cart Item' })
  @ApiResponse({
    status: 200,
    description: 'Cart item deleted successfully',
  })
  async deleteCartItem(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    await this.cartService.deleteCartItem(id);
    return {
      status: HttpStatus.OK,
      message: 'Cart item deleted successfully',
    };
  }
}
