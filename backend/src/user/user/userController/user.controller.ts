import { Body, Controller, Post } from '@nestjs/common';
import { UserLogin, UserRegister } from './user.dto';
import { UserService } from '../userService/user.service';

@Controller('user')
export class UserController {
    constructor(private account: UserService) { }

    @Post("register")
    async registerUser(@Body() regUser: UserRegister) {
        return await this.account.registerUser(regUser)
    }

    // @Post("login")
    // async loginUser(@Body() userLogin: UserLogin) {
    //     return await this.account.loginUser(userLogin)
    // }
}
