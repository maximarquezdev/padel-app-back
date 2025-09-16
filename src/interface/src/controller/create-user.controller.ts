import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common';
import { UserService } from '../../../service/src/user.service';
import { CreateUserInModel } from '../../../contract/src/in/create-user-in.model';
import { UserOut } from '../../../contract/src/out/user-out.model';

@Controller('users')
export class CreateUserController {
  constructor(
    @Inject('UserService') private readonly userService: UserService,
  ) {}

  @Post()
  @HttpCode(201)
  async createUser(@Body() body: CreateUserInModel): Promise<UserOut> {
    const item = await this.userService.createUser(body);
    return item;
  }
}
