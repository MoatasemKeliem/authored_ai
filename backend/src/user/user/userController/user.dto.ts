import { IsEmail, IsNotEmpty } from "class-validator";

export class UserRegister {
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsNotEmpty()
    password: string;

    @IsNotEmpty()
    role: 'user' | 'admin' | 'editor';
}

export class UserLogin {
    @IsEmail()
    email: string;

    @IsNotEmpty()
    password: string;
}