import { Body, Controller, Inject, Param, Put } from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { AuthService } from '../../../service/src/auth.service';

@Controller('change-password')
export class ChangePasswordController {
  constructor(
    @Inject('AuthService') private readonly authService: AuthService,
  ) {}

  @Put(':id')
  async changePassword(
    @Param('id') id: string,
    @Body() body: { password: string },
  ) {
    return this.authService.changePassword(id, body.password);
  }
}
