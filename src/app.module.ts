import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';

import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';

@Module({
  imports: [UserModule, AuthModule, PrismaModule],
  controllers: [ProductController],
  providers: [ProductService],
})
export class AppModule {}
