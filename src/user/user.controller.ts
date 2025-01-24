import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ParseIntPipe } from '@nestjs/common/pipes';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { JwtAuthGuard } from 'src/auth/juth-auth.guard';
import { AdminGuard } from 'src/auth/role.guard';
import { CreateUserDto } from './dto/creaate-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('users')
@Controller('api')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('user')
  @UseGuards(JwtAuthGuard, AdminGuard) // Ensure only admins can create users
  @ApiBearerAuth('Authorization')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get('user')
  @UseGuards(JwtAuthGuard, AdminGuard) // Ensure only admins can get users
  @ApiBearerAuth('Authorization')
  @ApiOperation({ summary: 'Get all users' })
  @ApiQuery({
    name: 'name',
    required: false,
    type: String,
    description: 'Filter users by name (case insensitive)',
  })
  @ApiResponse({ status: 200, description: 'List of users' })
  async findAll(@Query('name') name: string) {
    return this.userService.findAll(name);
  }

  @Get('user/:id')
  @UseGuards(JwtAuthGuard, AdminGuard) // Ensure only admins can get a user by ID
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'User ID' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, AdminGuard) // Ensure only admins can update users
  async update(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }
}
