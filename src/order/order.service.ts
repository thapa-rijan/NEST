import { Injectable } from '@nestjs/common';

import { CreateOrderDto } from './dto/create-order.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async createOrder(dto: CreateOrderDto & { userId: number }) {
    if (!dto.userId) throw new Error('userId is required');

    const order = await this.prisma.orderApproval.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone,
        address: dto.address,
        status: dto.status,
        paymentMethod: dto.paymentMethod,
        total: dto.total,
        approvedById: dto.approvedById,
        userId: dto.userId,
        approvedAt: dto.approvedById ? new Date() : null,
      },
    });

    await this.prisma.cartItem.deleteMany({
      where: {
        userId: dto.userId,
      },
    });

    return {
      message: 'Order placed successfully and cart cleared.',
      order,
    };
  }

  async getAllOrders() {
    return this.prisma.orderApproval.findMany({
      include: {
        user: true,
        approvedBy: true,
      },
    });
  }

  async updateOrderStatus(id: number, status: string) {
    return this.prisma.orderApproval.update({
      where: { id },
      data: { status },
    });
  }
}
