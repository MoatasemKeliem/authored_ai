import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from 'src/auth-service/auth-service.service';
import { LoginDto } from 'src/login.dto';
import { JwtGuard } from 'src/Strategy/jwt.guard';


@Controller('auth')
export class AuthControllerController {
    constructor(private authService: AuthService) { }

    @Post("login")
    async login(@Body() body: LoginDto) {
        const result = await this.authService.login(body)
        return { message: "You're logged in", status: 200, ...result }
    }

    @UseGuards(AuthGuard('local'))
    @UseGuards(JwtGuard)
    @Get()
    getProfile(@Request() req) {
        return req.user
    }
}
