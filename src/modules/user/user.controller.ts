import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserBulkDto } from './dto/create-user.dto';

@Controller('users')
export class UserController {
    constructor(private userService: UserService) {}

    @Get('/')
    getAll() {
        return this.userService.getAll();
    }

    @Post('/bulk')
    addUsers(@Body() body: CreateUserBulkDto) {
        return this.userService.addUsers(body);
    }
}
