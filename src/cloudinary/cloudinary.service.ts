import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: 'diu1yhzoh',
      api_key: '648831968678516',
      api_secret: 'Pg8AkavBY_a5v31aCS-X0SJZYxc',
    });
  }

  async uploadFile(file: Express.Multer.File): Promise<string> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ resource_type: 'auto' }, (error, result) => {
          if (error) {
            return reject(error);
          }
          resolve(result.secure_url); // Return the URL of the uploaded file
        })
        .end(file.buffer); // Pass the file buffer to the stream
    });
  }
}
