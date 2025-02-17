import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';

import { BannerService } from './banner.service';
import { CreateBannerDto } from './dto/create-banner.dto';

@Controller('banner')
export class BannerController {
  constructor(
    private bannerService: BannerService,
    private cloudinaryService: CloudinaryService,
  ) {}

  //get all banner
  @Get()
  @ApiOperation({ summary: 'Get all banner' })
  async getBanner() {
    return this.bannerService.getBanner();
  }

  //add banner
  @Post()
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
  @ApiOperation({ summary: 'Add a new banner' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 201, description: 'Banner added successfully' })
  async addBanner(@UploadedFile() file: Express.Multer.File,
  @Body() createBannerDto: CreateBannerDto
  ) {
    const filePath = await this.cloudinaryService.uploadFile(file);
    return this.bannerService.addBanner(createBannerDto, filePath);
  }
}
