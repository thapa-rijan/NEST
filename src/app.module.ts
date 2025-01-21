import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Import ConfigModule

import { UserModule } from './user/user.module';
import { PrismaModule } from 'prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // Load .env variables globally
    UserModule, // Your user management module
    AuthModule, // Authentication-related module
    PrismaModule, // Database access module (Prisma)
    ProductModule, // Module for handling products
    CloudinaryModule, // Cloudinary module for image uploads
  ],
  controllers: [], // No need to define controllers here since they're already in their respective modules
  providers: [], // No need to define services here either (they’re handled by their respective modules)
})
export class AppModule {}
