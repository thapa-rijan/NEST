import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto, filePath: string) {
    return this.prisma.product.create({
      data: {
        name: createProductDto.name,
        price: Number(createProductDto.price),
        description: createProductDto.description,
        quantity: Number(createProductDto.quantity),
        image: filePath, // Store the file path in the database
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany();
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

  async delete(id: number) {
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
