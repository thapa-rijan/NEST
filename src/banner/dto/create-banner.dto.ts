import { ApiProperty } from '@nestjs/swagger';

export class CreateBannerDto {
  @ApiProperty({
    type: 'string',
    format: 'binary', // Indicate that this is a file upload
    description: 'The image file of the product (upload from device)',
  })
  image: string;
}
