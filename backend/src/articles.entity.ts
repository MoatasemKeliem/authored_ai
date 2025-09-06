import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from './user.entity';

@Entity("article")
export class Article {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column('mediumtext')
    content: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => User, (user) => user.articles, { nullable: true })
    @JoinColumn({ name: 'authorId' }) // 👈 Viktigt för att få access till authorId
    author: User;

    @Column({ nullable: true })
    authorId: number; // 

}