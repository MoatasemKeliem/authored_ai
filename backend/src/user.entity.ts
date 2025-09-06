import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Article } from './articles.entity';


@Entity("user")
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ default: 'user' }) // eller 'admin', 'editor'
    role: 'user' | 'admin' | 'editor';

    @OneToMany(() => Article, (article) => article.author)
    articles: Article[];
}