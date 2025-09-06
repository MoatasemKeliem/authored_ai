import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArticleDto, CreateArticleDto } from './articles.dto';
import { Article } from 'src/articles.entity';
import { User } from 'src/user.entity';

@Injectable()
export class ArticlesService {
    constructor(@InjectRepository(Article) private articleRepository: Repository<Article>, @InjectRepository(User) private userRepository: Repository<User>) { }

    async fetchArticles() {
        return await this.articleRepository.find()
    }

    async createArticle(articleAdd: CreateArticleDto, author: User) {
        const articleToAdd = await this.articleRepository.create(articleAdd)
        articleToAdd.author = author
        if (!articleAdd) {
            throw new HttpException("Something went wrong, couldn't upload!", HttpStatus.BAD_REQUEST)
        }

        await this.articleRepository.save(articleToAdd)
        return { message: "Your article was created successfully!", status: 200, created: `Article with the title ${articleAdd.title} was created` }
    }

    async removeArticle(id: number) {
        const articleToDelete = await this.articleRepository.findOne({ where: { id } })
        if (!articleToDelete) {
            throw new HttpException(`Couldn't find the article with the id of ${id}`, HttpStatus.BAD_REQUEST)
        }
        await this.articleRepository.delete({ id })

        return { message: `Article with the id of ${id} was deleted successfully` }
    }

    async GetArticleById(id: number) {
        const findArticleById = await this.articleRepository.findOne({ where: { id }, relations: ["author"] })
        if (!findArticleById) {
            throw new HttpException("Article not found", HttpStatus.BAD_REQUEST)
        }
        let authorWithoutPassword = null;
        if (findArticleById.author) {
            const { password, ...authorWithoutPassword } = findArticleById.author
        }

        return { ...findArticleById, author: authorWithoutPassword }
    }

    async GetArticlesByAuthor(id: number) {
        const findAllArticlesByAuthor = await this.articleRepository.find({ where: { author: { id } }, relations: ["author"] })
        if (!findAllArticlesByAuthor) {
            throw new HttpException("Author not found", HttpStatus.BAD_REQUEST)
        }
        const sanitizedArticles = findAllArticlesByAuthor.map(article => {
            const { password, ...authorWithoutPassword } = article.author;

            return {
                id: article.id,
                title: article.title,
                content: article.content,
                createdAt: article.createdAt,
                author: authorWithoutPassword,
            };
        });
        return sanitizedArticles
    }


    async getAllAuthors(): Promise<User[]> {
        return this.userRepository
            .createQueryBuilder("user")
            .innerJoin("user.articles", "article")
            .getMany();
    }

}
