import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { MessageModule } from './message/message.module';
import { UserModule } from './user/user.module';
import { ExceptionHandler } from './utils/exception/exception.handler';
import { AtlasController } from './utils/atlas.controller';
import { HealthController } from './utils/health.controller';
import { WinstonLoggerModule } from './utils/winston/winston.module';
import { UploadModule } from './upload/upload.module';

const mongoUri = process.env.MONGO_URI;

// Without this the app happily tries to connect to a database literally named
// "123" and fails with an error that says nothing about the missing variable.
if (!mongoUri) {
  throw new Error(
    'MONGO_URI is not set. Add it to backend/.env (see .env.example) or to the environment variables of your host.',
  );
}

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // 10 requests per minute throttles a single page load (auth/me, friends,
    // recommendations, requests...), so the limit is raised to a demo-friendly
    // ceiling. It still caps brute force on /auth/signin and spam on the REST
    // routes. Long-lived socket traffic does not go through this guard.
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 120,
      },
    ]),
    MongooseModule.forRoot(mongoUri, {}),
    AuthModule,
    UserModule,
    WinstonLoggerModule,
    ChatModule,
    MessageModule,
    UploadModule,
  ],
  controllers: [HealthController, AtlasController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_FILTER,
      useClass: ExceptionHandler,
    },
  ],
})
export class AppModule { }
