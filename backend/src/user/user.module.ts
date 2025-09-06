import { Module } from '@nestjs/common';
import { User } from 'src/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user/userController/user.controller';
import { UserService } from './user/userService/user.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [TypeOrmModule.forFeature([User]), JwtModule.register({
        secret: process.env.JWT_SECRET,
        signOptions: { expiresIn: '1h' },
    }),],
    providers: [UserService],
    controllers: [UserController],
    exports: [UserService],
})
export class UserModule { }