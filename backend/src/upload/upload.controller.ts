import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { UploadService } from './upload.service';

// Multer's default memory storage is what we want here: the buffer goes
// straight into MongoDB. Cap it just under the 16 MB document limit.
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('image', { limits: { fileSize: MAX_UPLOAD_BYTES } }),
  )
  async uploadFile(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('No image uploaded');

    const url = await this.uploadService.saveImage(file.buffer, file.mimetype);

    return {
      filename: url.split('/').pop(),
      url,
    };
  }

  @Get('image/:id')
  async getImage(@Param('id') id: string, @Res() res: Response) {
    const image = await this.uploadService.getImage(id);

    res.setHeader('Content-Type', image.contentType);
    // Ids are immutable, so the bytes never change.
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(image.data);
  }
}
