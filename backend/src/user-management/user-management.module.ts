import { Module } from '@nestjs/common';
import { UserManagamentService } from './service/user-managament.service';
import { UserManagementController } from './controller/user-management.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UserManagamentService],
    controllers: [UserManagementController]
})
export class UserManagementModule { }
