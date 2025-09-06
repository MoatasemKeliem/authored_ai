import { Body, HttpException, HttpStatus, Injectable, Post } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user.entity';
import { Repository } from 'typeorm';
import { UserLogin, UserRegister } from '../userController/user.dto';
import * as bcrypt from "bcrypt"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>, private jwtService: JwtService) { }

    async registerUser(@Body() createUser: UserRegister) {
        const { name, password, email, role } = createUser
        const alreadyExist = await this.usersRepository.findOne({ where: { email } })
        if (alreadyExist) {
            throw new HttpException("User already exist", HttpStatus.FORBIDDEN)
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = { name, email, role, password: hashedPassword }
        const newUserData = this.usersRepository.create(newUser)
        const savedUser = await this.usersRepository.save(newUserData);
        return { message: "User was created successfully", status: HttpStatus.OK }
    }


    async loginUser(@Body() UserLogin: UserLogin) {
        const { email, password } = UserLogin
        const user = await this.usersRepository.findOne({ where: { email } })
        if (!user) {
            throw new HttpException("Invalid credentials", HttpStatus.FORBIDDEN)
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            throw new HttpException("Invalid credentials", HttpStatus.UNAUTHORIZED)
        }
        const token = this.jwtService.sign({ email: user.email, id: user.id }, { expiresIn: "1h" })
        return { message: "You have logged in successfully!", accessToken: token, role: user.role, id: user.id }
    }
}
