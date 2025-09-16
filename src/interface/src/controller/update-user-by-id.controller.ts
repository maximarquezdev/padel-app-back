import {
  Body,
  Controller,
  HttpCode,
  Inject,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from '../../../service/src/user.service';
import { UserOut } from '../../../contract/src/out/user-out.model';
import { UpdateUserByIdIn } from 'src/contract/src/in/update-user-by-id-in.model';

@Controller('users')
export class UpdateUserByIdController {
  constructor(
    @Inject('UserService') private readonly userService: UserService,
  ) {}

  @Put(':id')
  @HttpCode(201)
  async updateUserById(
    @Body() body: UpdateUserByIdIn,
    @Param('id') id: string,
  ): Promise<UserOut> {
    const item = await this.userService.updateUserById(id, body);
    return item;
  }
}
