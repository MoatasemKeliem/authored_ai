import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from "bcrypt"
import { LoginDto } from 'src/login.dto';
import { User } from 'src/user.entity';
import { Article } from 'src/articles.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>, private jwtService: JwtService) { }

    async validateUser(email: string, password: string) {
        const user = await this.usersRepository.findOne({
            where: { email },
            relations: ['articles']
        })
        if (!user) {
            throw new HttpException("User not found!", HttpStatus.FORBIDDEN)
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            throw new HttpException("Invalid credentials", HttpStatus.UNAUTHORIZED)
        }
        return user
    }

    async login(body: LoginDto) {
        const user = await this.validateUser(body.email, body.password)
        const payload = { email: user.email, id: user.id, role: user.role }
        const token = this.jwtService.sign(payload)
        const sendLogin = { accessToken: token, role: user.role, id: user.id, name: user.name, articles: user.articles }
        return sendLogin
    }
}
