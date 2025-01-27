import { Injectable, NotFoundException } from '@nestjs/common';
import { CartItem } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class CartItemService {
  constructor(private readonly prisma: PrismaService) {}

  async addToCart(
    userId: number,
    productId: number,
    quantity: number = 1,
  ): Promise<CartItem> {
    const existingCartItem = await this.prisma.cartItem.findFirst({
      where: {
        userId,
        productId,
      },
    });

    if (existingCartItem) {
      return this.prisma.cartItem.update({
        where: { id: existingCartItem.id },
        data: {
          quantity: {
            increment: quantity,
          },
        },
      });
    } else {
      return this.prisma.cartItem.create({
        data: {
          userId,
          productId,
          quantity,
        },
      });
    }
  }

  //get cart item
  async getCartItems(userId: number): Promise<CartItem[]> {
    return this.prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
    });
  }

  //delte cart item
  async deleteCartItem(id: number) {
    const product = await this.prisma.cartItem.findUnique({
      where: {
        id,
      },
    });
    if (!product) {
      throw new NotFoundException(`Cart with Id ${id} is not found`);
    }
    return this.prisma.cartItem.delete({
      where: {
        id,
      },
    });
  }
}
