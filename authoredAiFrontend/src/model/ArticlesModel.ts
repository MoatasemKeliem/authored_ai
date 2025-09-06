export interface Articles {
    id: number,
    title: string,
    content: string,
    createdAt: string,
    author: Author
}

export interface Author {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface CreateArticle {
    title: string,
    prompt: string
}