import { IsNotEmpty } from "class-validator";

export class ArticleDto {
    id: number;

    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    content: string;


    createdAt: Date;

}


export class CreateAiArticleDto {
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    prompt: string;
}

export class CreateArticleDto {
    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    content: string;
}


export class PublicUser {
    id: number;
    name: string;
    email: string;
    role: 'user' | 'admin' | 'editor';
}