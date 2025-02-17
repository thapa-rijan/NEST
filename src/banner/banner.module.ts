import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { CloudinaryModule } from 'src/cloudinary/cloudinary.module';

@Module({
    imports: [CloudinaryModule, PrismaModule],
    controllers: [],
    providers: [],
})
export class BannerModule {}
