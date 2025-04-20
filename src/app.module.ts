import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { UserModule } from './user/user.module';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { CartItemService } from './cart-item/cart-item.service';
import { CartItemController } from './cart-item/cart-item.controller';
import { CartItemModule } from './cart-item/cart-item.module';
import { BannerService } from './banner/banner.service';
import { BannerController } from './banner/banner.controller';
import { BannerModule } from './banner/banner.module';
import { MailModule } from './mail/mail.module';
import { BooksModule } from './books/books.module';
import { AssignmentsModule } from './assignments/assignments.module';
import { OrderController } from './order/order.controller';
import { OrderService } from './order/order.service';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UserModule,
    AuthModule,
    PrismaModule,
    ProductModule,
    CloudinaryModule,
    CartItemModule,
    BannerModule,
    MailModule,
    BooksModule,
    AssignmentsModule,
    OrderModule,
  ],
  controllers: [CartItemController, BannerController, OrderController],
  providers: [CartItemService, BannerService, OrderService],
})
export class AppModule {}
