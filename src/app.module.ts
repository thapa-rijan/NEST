import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Import ConfigModule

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

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // Load .env variables globally
    UserModule, // Your user management module
    AuthModule, // Authentication-related module
    PrismaModule, // Database access module (Prisma)
    ProductModule, // Module for handling products
    CloudinaryModule,
    CartItemModule,
    BannerModule,
    MailModule,
    // Cloudinary module for image uploads
  ],
  controllers: [CartItemController, BannerController], // No need to define controllers here since they're already in their respective modules
  providers: [CartItemService, BannerService], // No need to define services here either (they’re handled by their respective modules)
})
export class AppModule {}
