import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth.service';
import { AuthWithGoogleUC } from 'src/usecase/src/auth-with-google.usecase';
import { UserRepository } from 'src/repository/src/user.repository';
import { UserOut } from 'src/contract/src/out/user-out.model';
import { FindUserByEmailUC } from 'src/usecase/src/find-user-by-email.usecase';
import { UpdateUserByIdUC } from 'src/usecase/src/update-user-by-id.usecase';
import { FindUserByIdUC } from 'src/usecase/src/find-user-by-id.usecase';

@Injectable()
export class AuthServiceImpl implements AuthService {
  private readonly authWithGoogleUC: AuthWithGoogleUC;
  private readonly saltRounds = 12;
  private readonly findUserByIdUC: FindUserByIdUC;
  private readonly updateUserByIdUC: UpdateUserByIdUC;

  constructor(
    @Inject('UserRepository') private userRepository: UserRepository,
  ) {
    this.authWithGoogleUC = AuthWithGoogleUC.getInstance();
    this.findUserByIdUC = FindUserByIdUC.getInstance();
    this.updateUserByIdUC = UpdateUserByIdUC.getInstance();
  }

  async hashPassword(password: string): Promise<string> {
    if (!password) {
      return Promise.resolve('');
    }
    return bcrypt.hash(password, this.saltRounds);
  }

  async comparePassword(plainPassword: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hash);
  }

  async authWithCredentials(email: string, password: string): Promise<UserOut> {
    const user = await this.userRepository.findUserByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const isPasswordValid = await this.comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }
    return user;
  }

  async authWithGoogle(idToken: string): Promise<UserOut> {
    const user = await this.authWithGoogleUC.exec(this.userRepository, idToken);
    if (!user) {
      throw new UnauthorizedException('Invalid Google authentication');
    }
    return user.user;
  }

  async changePassword(id: string, password: string): Promise<UserOut> {
    const user = await this.findUserByIdUC.exec(this.userRepository, id);
    console.log(password);
    if (!user) {
      throw new UnauthorizedException('Invalid user');
    }
    const updatedUser = this.updateUserByIdUC.exec(this.userRepository, id, {
      password: await this.hashPassword(password),
    });
    return updatedUser;
  }
}
