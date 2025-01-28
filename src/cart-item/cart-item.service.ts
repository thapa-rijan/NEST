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

  async getCartItems(userId: number): Promise<CartItem[]> {
    return this.prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
      orderBy: {
        id: 'asc',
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

  // Increment cart item quantity
  async incrementCartItem(id: number, quantity: number = 1): Promise<CartItem> {
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id },
    });
    if (!cartItem) {
      throw new NotFoundException(`Cart item with Id ${id} is not found`);
    }

    return this.prisma.cartItem.update({
      where: { id },
      data: {
        quantity: {
          increment: quantity,
        },
      },
    });
  }

  //Decrement cart item quantity
  async decremnetCartItem(id: number): Promise<CartItem> {
    const cartItem = await this.prisma.cartItem.findUnique({
      where: {
        id,
      },
    });
    console.log(cartItem);
    if (!cartItem) {
      throw new NotFoundException(`Cart item with Id ${id} is not found`);
    }

    const newQuantity = cartItem.quantity - 1;
    console.log({ newQuantity });
    if (newQuantity <= 0) {
      await this.deleteCartItem(id);
      return cartItem;
    }
    return this.prisma.cartItem.update({
      where: { id },
      data: {
        quantity: newQuantity,
      },
    });
  }
}
