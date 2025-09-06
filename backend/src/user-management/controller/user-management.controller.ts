import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, UseGuards } from '@nestjs/common';
import { UserManagamentService } from '../service/user-managament.service';
import { ChangeRole } from '../user-management.dto';
import { Roles } from 'src/roles.decorater';
import { RolesGuardGuard } from 'src/roles-guard/roles-guard.guard';
import { JwtGuard } from 'src/Strategy/jwt.guard';


@UseGuards(JwtGuard, RolesGuardGuard)
@Roles("admin")
@Controller('management')
export class UserManagementController {
    constructor(private usersToManage: UserManagamentService) { }


    @Get("/users")
    async getUsers() {
        return await this.usersToManage.fetchUsers()
    }

    @Patch("users/:id/role")
    async UpdateUser(@Param("id", ParseIntPipe) id: number, @Body() updateItem: ChangeRole) {
        return await this.usersToManage.userToUpdate(id, updateItem)
    }

    @Delete("users/delete/:id")
    async deleteUser(@Param("id") id: number) {
        return await this.usersToManage.removeUser(id)
    }
}
