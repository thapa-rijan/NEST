import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  BadRequestException,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  Delete,
  Patch,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiConsumes,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { UpdateProductDto } from './dto/update-product.dto';
import { JwtAuthGuard } from 'src/auth/juth-auth.guard';
@ApiBearerAuth('Authorization')
@Controller('product')
export class ProductController {
  constructor(
    private productService: ProductService,
    private cloudinaryService: CloudinaryService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new BadRequestException('Invalid file type'), false);
        }
        callback(null, true);
      },
    }),
  )
  @ApiOperation({ summary: 'Create a new product' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: CreateProductDto })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile() file: Express.Multer.File,
    @Request() req: any,
  ) {
    if (!file) {
      throw new BadRequestException('File not uploaded');
    }
    const userId = req.user?.userId;
    // Upload to Cloudinary and get the image URL
    const fileUrl = await this.cloudinaryService.uploadFile(file);

    // Save product to the database
    return this.productService.create(createProductDto, fileUrl, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiQuery({
    name: 'name',
    required: false,
    type: String,
    description: 'Filter by product name',
  })
  @ApiResponse({ status: 200, description: 'List of products' })
  async findAll(@Query('name') name: string) {
    return { data: await this.productService.findAll(name) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a product by ID' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Product found' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return { data: await this.productService.findById(id) };
  }

  //update product
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.startsWith('image/')) {
          return callback(new BadRequestException('Invalid file type'), false);
        }
        callback(null, true);
      },
    }),
  )
  @ApiParam({ name: 'id', type: 'number' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateProductDto })
  @ApiResponse({ status: 200, description: 'Product updated successfully!' })
  async updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProductDto: UpdateProductDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    let fileUrl = null;

    if (file) {
      fileUrl = await this.cloudinaryService.uploadFile(file);
    }

    return {
      data: await this.productService.updateProduct(
        id,
        updateProductDto,
        fileUrl,
      ),
    };
  }

  //delete prodcut
  @Delete(':id')
  @ApiOperation({ summary: 'Delete Product' })
  @ApiParam({ name: 'id', type: 'number' })
  @ApiResponse({ status: 200, description: 'Product deleted successfully!' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.productService.delete(id);
  }
  @Get('user/products')
  @ApiOperation({ summary: 'Get products by user ID' })
  @ApiResponse({ status: 200, description: 'List of products for the user' })
  @UseGuards(JwtAuthGuard) // Ensure the user is authenticated
  async findByUserId(@Request() req: any) {
    const userId = req.user.userId; // Ensure this is a number
    if (typeof userId !== 'number') {
      throw new BadRequestException('User ID must be a number');
    }
    return { data: await this.productService.findByUserId(userId) };
  }
}
