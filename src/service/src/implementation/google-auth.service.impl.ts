import { Inject, UnauthorizedException } from '@nestjs/common';
import { GoogleAuthService } from '../google-auth.service';
import { UserRepository } from '../../../repository/src/user.repository';
import { AuthWithGoogleUC } from 'src/usecase/src/auth-with-google.usecase';
import { UserOut } from 'src/contract/src/out/user-out.model';

export class GoogleAuthServiceImpl implements GoogleAuthService {
  private readonly authWithGoogleUC: AuthWithGoogleUC;

  constructor(
    @Inject('UserRepository') private userRepository: UserRepository,
  ) {
    this.authWithGoogleUC = AuthWithGoogleUC.getInstance();
  }

  async authWithGoogle(idToken: string): Promise<UserOut> {
    const user = await this.authWithGoogleUC.exec(this.userRepository, idToken);
    if (!user) {
      throw new UnauthorizedException('Invalid Google authentication');
    }
    return user.user;
  }
}
