import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from 'src/auth-service/auth-service.service';
import { JwtStrategy } from 'src/Strategy/jwt.strategy';
import { LocalStrategy } from 'src/Strategy/local.strategy';
import { User } from 'src/user.entity';
import { UserModule } from 'src/user/user.module';



@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        UserModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET,
            signOptions: { expiresIn: process.env.EXPIRES_IN }
        }),
        ConfigModule,
        PassportModule],
    providers: [AuthService, JwtStrategy, LocalStrategy],
    exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule {
}
