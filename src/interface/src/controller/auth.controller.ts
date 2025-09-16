import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common';
import { UserService } from '../../../service/src/user.service';
import { UserOut } from '../../../contract/src/out/user-out.model';
import { AuthWithGoogleInModel } from 'src/contract/src/in/auth-with-google-in.model';
import { AuthWithCredentialsInModel } from 'src/contract/src/in/auth-with-credentials-in.model';
import { AuthService } from 'src/service/src/auth.service';

@Controller('auth')
export class createUserWithGoogleController {
  constructor(
    @Inject('UserService') private readonly userService: UserService,
    @Inject('AuthService') private readonly authService: AuthService,
  ) {}

  @Post('google')
  @HttpCode(201)
  async createUserWithGoogle(
    @Body() body: AuthWithGoogleInModel,
  ): Promise<UserOut> {
    const item = await this.userService.createUserWithGoogle(body);
    return item;
  }

  @Post('sign-in')
  @HttpCode(200)
  async authWithCredentials(
    @Body() body: AuthWithCredentialsInModel,
  ): Promise<UserOut> {
    const item = await this.authService.authWithCredentials(
      body.email,
      body.password,
    );

    return item;
  }
}
