import { Controller, Get } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';

@Controller('health')
export class HealthController {
  /**
   * Liveness endpoint for uptime pingers / Render's health check.
   *
   * Deliberately does not touch MongoDB: a free instance that is awake but
   * cannot reach the database should still answer so the platform does not
   * keep restarting it. `@SkipThrottle` keeps the monitor from eating the
   * request budget of real users.
   */
  @SkipThrottle()
  @Get()
  check() {
    return {
      status: 'ok',
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    };
  }
}
