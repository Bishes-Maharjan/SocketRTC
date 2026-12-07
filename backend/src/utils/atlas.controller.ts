import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { SkipThrottle } from '@nestjs/throttler';
import type { Connection } from 'mongoose';

@Controller('atlas')
export class AtlasController {
  constructor(
    @InjectConnection() private readonly connection: Connection,
  ) {}

  /**
   * Lightweight MongoDB ping endpoint for scheduled keep-alive cron jobs
   * so free-tier MongoDB Atlas clusters don't pause from inactivity.
   */
  @SkipThrottle()
  @Get()
  async pingAtlas() {
    if (!this.connection.db) {
      throw new ServiceUnavailableException('MongoDB connection is not ready');
    }

    await this.connection.db.admin().ping();

    return {
      status: 'ok',
      db: 'connected',
      timestamp: new Date().toISOString(),
    };
  }
}
