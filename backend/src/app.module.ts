import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from "@nestjs/typeorm"
import { Article } from './articles.entity';
import { User } from './user.entity';
import { JwtModule } from "@nestjs/jwt"
import { DataSource } from 'typeorm';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth-module/auth-module.module';
import { AuthService } from './auth-service/auth-service.service';
import { AuthControllerController } from './auth-controller/auth-controller.controller';
import { UserManagementModule } from './user-management/user-management.module';
import { ArticlesModule } from './articles/articles.module';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuardGuard } from './roles-guard/roles-guard.guard';
import { JwtGuard } from './Strategy/jwt.guard';
import { GroqAiModule } from './groq-ai/groq-ai.module';
import { ConfigModule } from '@nestjs/config';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [Article, User],
      synchronize: true,
    }), JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: process.env.EXPIRES_IN
      }
    }), UserModule, AuthModule, UserManagementModule, ArticlesModule, GroqAiModule,
  ],
  controllers: [AppController, AuthControllerController],
  providers: [AppService],
})
export class AppModule {
  constructor(private dataSource: DataSource) { }
}
