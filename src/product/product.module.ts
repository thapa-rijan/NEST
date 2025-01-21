import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { CloudinaryModule } from '../cloudinary/cloudinary.module'; // Import Cloudinary module
import { PrismaModule } from 'prisma/prisma.module';

@Module({
  imports: [CloudinaryModule, PrismaModule],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
