import { Body, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChangeRole } from '../user-management.dto';
import { User } from 'src/user.entity';

@Injectable()
export class UserManagamentService {
    constructor(@InjectRepository(User)
    private usersRepository: Repository<User>) { }

    async fetchUsers() {
        return await this.usersRepository.find()
        // return data
    }

    async userToUpdate(id: number, @Body() roleToChange: ChangeRole) {
        const user = await this.usersRepository.findOne({ where: { id } })
        if (!user) {
            throw new HttpException("Sorry, user doesn't exist!", HttpStatus.FORBIDDEN)
        }
        const newRole = await this.usersRepository.save({ ...user, role: roleToChange.role })
        return { message: "Role changed successfully!", status: 200, update: `role changed to ${newRole.role}` }
    }

    async removeUser(id: number) {
        const findToDelete = await this.usersRepository.findOne({ where: { id } })
        if (!findToDelete) {
            throw new HttpException("Couldn't fin this user to delete", HttpStatus.FORBIDDEN)
        }
        await this.usersRepository.delete({ id })
        return { message: `User with the id of ${id} was deleted` }
    }
}
