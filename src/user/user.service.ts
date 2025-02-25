import {
  Injectable,
  NotFoundException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { PrismaService } from 'prisma/prisma.service';
import { CreateUserDto } from './dto/creaate-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Create user
  async create(createUserDto: CreateUserDto, filePath: string) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new HttpException(
        'Email is already in use',
        HttpStatus.BAD_REQUEST,
      );
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Ensure the values are booleans (convert from string if necessary)
    const isSuperAdmin = this.convertToBoolean(createUserDto.isSuperAdmin);
    const isAdmin = this.convertToBoolean(createUserDto.isAdmin);
    const user = this.convertToBoolean(createUserDto.user);

    return this.prisma.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
        image: filePath,
        isAdmin,
        isSuperAdmin,
        user,
      },
    });
  }

  // Utility function to convert string 'true'/'false' to boolean
  private convertToBoolean(value: any): boolean {
    if (typeof value === 'boolean') {
      return value;
    }
    if (value === 'true') {
      return true;
    }
    if (value === 'false') {
      return false;
    }
    return false; // default to false if not a valid string
  }

  // Find all users
  async findAll(name?: string) {
    const searchOptions: any = {};
    if (name) {
      searchOptions.name = {
        contains: name,
        mode: 'insensitive',
      };
    }
    return this.prisma.user.findMany({
      where: searchOptions,
      select: {
        id: true,
        name: true,
        email: true,
        isAdmin: true,
      },
    });
  }

  // Find a single user by ID
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        isAdmin: true,
        isSuperAdmin: true,
        user: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  // Get current user
  async getCurrentUser(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phoneNumber: true,
        isAdmin: true,
        isSuperAdmin: true,
        user: true,
        image: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }
    return { data: { user } };
  }

  // Update user (PATCH request)
  async update(id: number, updateUserDto: UpdateUserDto, fileUrl?: string) {
    const userId = Number(id);

    if (isNaN(userId)) {
      throw new HttpException('Invalid user ID', HttpStatus.BAD_REQUEST);
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    if (updateUserDto.email) {
      const existingUserWithEmail = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });
      if (existingUserWithEmail && existingUserWithEmail.id !== userId) {
        throw new HttpException(
          'Email is already in use by another user',
          HttpStatus.BAD_REQUEST,
        );
      }
    }
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    if (fileUrl) {
      updateUserDto.image = fileUrl;
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: updateUserDto,
    });
  }

  // Delete user
  async delete(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    await this.prisma.cartItem.deleteMany({
      where: { userId: id },
    });

    return this.prisma.user.delete({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        isAdmin: true,
        isSuperAdmin: true,
        user: true,
      },
    });
  }
}
