// upload/upload.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { StoredImage, StoredImageDocument } from './model/image.model';

@Injectable()
export class UploadService {
  constructor(
    @InjectModel(StoredImage.name)
    private imageModel: Model<StoredImageDocument>,
  ) {}

  /** Persist an image and return the path it is served from. */
  async saveImage(buffer: Buffer, contentType: string): Promise<string> {
    const image = await this.imageModel.create({
      data: buffer,
      contentType: contentType || 'image/jpeg',
    });

    return `/upload/image/${image._id.toString()}`;
  }

  async getImage(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('Image not found');
    }

    const image = await this.imageModel.findById(id).lean();
    if (!image) throw new NotFoundException('Image not found');

    // `.lean()` skips Mongoose's Buffer casting, so the driver hands back a BSON
    // Binary. Passing that to res.send() makes Express JSON-serialize it into a
    // base64 string, which browsers then block (ORB) because the body is no
    // longer an image. Always hand the controller real bytes.
    return {
      contentType: image.contentType,
      data: toBuffer(image.data),
    };
  }

  /** Download a remote image (e.g. a Google avatar) and store it ourselves. */
  async downloadAndSaveImage(url: string): Promise<string> {
    try {
      // Fetch image from URL
      const response = await fetch(url, {
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.statusText}`);
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      const contentType =
        response.headers.get('content-type')?.split(';')[0] ?? 'image/jpeg';

      return await this.saveImage(buffer, contentType);
    } catch (error) {
      console.error('Error downloading image:', error);
      // Callers fall back to the remote URL when this returns an empty string.
      return '';
    }
  }
}

/**
 * Mongo hands Buffer fields back as a BSON Binary when the query is lean: the
 * bytes are inside but `Buffer.isBuffer()` is false, so Express would serialize
 * the value as JSON (base64) instead of sending the image.
 */
function toBuffer(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;

  const binary = value as
    | { buffer?: Uint8Array; value?: () => Buffer | Uint8Array }
    | null
    | undefined;
  if (!binary) return Buffer.alloc(0);

  if (typeof binary.value === 'function') return Buffer.from(binary.value());
  if (binary.buffer) return Buffer.from(binary.buffer);

  return Buffer.alloc(0);
}
