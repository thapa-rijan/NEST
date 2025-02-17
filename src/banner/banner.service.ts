import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateBannerDto } from './dto/create-banner.dto';

@Injectable()
export class BannerService {
  constructor(private prisma: PrismaService) {}

  async getBanner() {
    return this.prisma.banner.findMany({
      select: {
        id: true,
        image: true,
      },
    });
  }

  // Add banner
  async addBanner(createBannerDto: CreateBannerDto, filePath: string) {
    return this.prisma.banner.create({
      data: {
        image: filePath,
      },
    });
  }
}
