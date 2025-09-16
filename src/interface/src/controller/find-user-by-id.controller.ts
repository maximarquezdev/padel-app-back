import { Controller, Get, HttpCode, Inject, Param } from '@nestjs/common';
import { UserService } from '../../../service/src/user.service';
import { UserOut } from '../../../contract/src/out/user-out.model';

@Controller('users')
export class FindUserByIdController {
  constructor(
    @Inject('UserService') private readonly userService: UserService,
  ) {}

  @Get(':id')
  @HttpCode(201)
  async findUserById(@Param('id') id: string): Promise<UserOut> {
    const item = await this.userService.findUserById(id);
    return item;
  }
}
