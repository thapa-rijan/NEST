// app.module.ts or auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'prisma/prisma.module';
import { AdminGuard } from './role.guard';

@Module({
  imports: [JwtModule.register({ secret: 'your-secret-key' }), PrismaModule],
  providers: [AuthService, JwtStrategy, AdminGuard],
  controllers: [AuthController],
})
export class AuthModule {}
