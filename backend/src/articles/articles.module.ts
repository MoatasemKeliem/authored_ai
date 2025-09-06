import { Module } from '@nestjs/common';
import { ArticlesController } from './articles.controller';
import { ArticlesService } from './articles.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from 'src/articles.entity';
import { GroqAiService } from 'src/groq-ai/groq-ai.service';
import { User } from 'src/user.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Article, User])],
  controllers: [ArticlesController],
  providers: [ArticlesService, GroqAiService]
})
export class ArticlesModule { }
