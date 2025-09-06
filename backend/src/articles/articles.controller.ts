import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { ArticleDto, CreateAiArticleDto, CreateArticleDto } from './articles.dto';
import { Request } from 'express';
import { Roles } from 'src/roles.decorater';
import { GroqAiService } from 'src/groq-ai/groq-ai.service';
import { RolesGuardGuard } from 'src/roles-guard/roles-guard.guard';
import { JwtGuard } from 'src/Strategy/jwt.guard';
import { User } from 'src/user.entity';

@UseGuards(JwtGuard, RolesGuardGuard)
@Controller('articles')
export class ArticlesController {
    constructor(private articlesService: ArticlesService, private groqAiService: GroqAiService) { }


    @Roles("admin", "user")
    @Get()
    async getAllArticles() {
        return await this.articlesService.fetchArticles()
    }

    @Roles("user", "admin")
    @Post()
    async addArticles(@Body() articleToAdd: CreateArticleDto, @Req() req: Request) {
        const user = req.user as User
        return this.articlesService.createArticle(articleToAdd, user)
    }

    @Roles("user", "admin")
    @Post("/generate")
    async genareteArticle(@Body() dto: CreateAiArticleDto, @Req() req: Request) {
        const genareteText = await this.groqAiService.groqAi(dto.prompt)
        const user = req.user as User

        const newArticle = {
            title: dto.title,
            content: genareteText,
        }

        return this.articlesService.createArticle(newArticle, user)
    }

    @Get("all-authors")
    async getAllAuthors() {
        return await this.articlesService.getAllAuthors()
    }

    @Roles("admin", "user")
    @Delete("delete/:id")
    async deleteArticle(@Param("id") id: number) {
        return this.articlesService.removeArticle(id)
    }

    @Get("author/:id")
    async ArticlesByAuthor(@Param("id") id: number) {
        return await this.articlesService.GetArticlesByAuthor(id)
    }

    @Get("/:id")
    async GetArticleById(@Param("id") id: number) {
        return await this.articlesService.GetArticleById(id)
    }
}
