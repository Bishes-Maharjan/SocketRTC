import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

/**
 * Avatars live in MongoDB rather than ./public/uploads because managed hosts
 * (Render, Fly, Heroku) rebuild the filesystem on every deploy and restart, so
 * anything written to disk disappears. A single image document is well under
 * the 16 MB document limit and we cap uploads at 5 MB.
 */
@Schema({ timestamps: true })
export class StoredImage {
  @Prop({ type: String, required: true })
  contentType: string;

  @Prop({ type: Buffer, required: true })
  data: Buffer;
}

export type StoredImageDocument = HydratedDocument<StoredImage>;
export const StoredImageSchema = SchemaFactory.createForClass(StoredImage);
