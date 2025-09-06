import { IsNotEmpty } from "class-validator";

export class ChangeRole {
    @IsNotEmpty()
    role: 'user' | 'admin' | 'editor';
}