import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { PrismaService } from 'prisma/prisma.service';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(
    createProductDto: CreateProductDto,
    filePath: string,
    userId: number,
  ) {
    return this.prisma.product.create({
      data: {
        name: createProductDto.name,
        price: Number(createProductDto.price),
        description: createProductDto.description,
        quantity: Number(createProductDto.quantity),
        image: filePath,
        userId,
      },
    });
  }

  async findAll(name?: string) {
    const searchOptions: any = {};
    if (name) {
      searchOptions.name = {
        contains: name,
        mode: 'insensitive',
      };
    }
    return this.prisma.product.findMany({
      where: searchOptions,
      orderBy: {
        id: 'asc',
      },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        quantity: true,
        image: true,
      },
    });
  }

  async findById(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  //upddate product
  async updateProduct(
    id: number,
    updateProductDto: UpdateProductDto,
    filePath: string,
  ) {
    const existingProduct = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    const updateData: any = {
      ...(updateProductDto.name !== undefined && {
        name: updateProductDto.name,
      }),
      ...(updateProductDto.price !== undefined && {
        price: Number(updateProductDto.price),
      }),
      ...(updateProductDto.description !== undefined && {
        description: updateProductDto.description,
      }),
      ...(updateProductDto.quantity !== undefined && {
        quantity: Number(updateProductDto.quantity),
      }),
      ...(filePath && { image: filePath }),
    };

    return this.prisma.product.update({
      where: { id },
      data: updateData,
    });
  }

  // New method to find products by userId
  async findByUserId(userId: number) {
    return this.prisma.product.findMany({
      where: { userId },
      orderBy: {
        id: 'asc',
      },
    });
  }
  //delete product
  async delete(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    const cartItems = await this.prisma.cartItem.findMany({
      where: {
        productId: id,
      },
    });

    await Promise.all(
      cartItems.map((cartItem) =>
        this.prisma.cartItem.delete({
          where: {
            id: cartItem.id,
          },
        }),
      ),
    );

    return this.prisma.product.delete({
      where: {
        id,
      },
    });
  }
}
