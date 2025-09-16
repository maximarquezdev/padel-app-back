import { UpdateUserByIdIn } from './../../../contract/src/in/update-user-by-id-in.model';
import { FindUserByEmailUC } from './../../../usecase/src/find-user-by-email.usecase';
import { UserService } from '../user.service';
import { Inject, Logger } from '@nestjs/common';
import { UserRepository } from '../../../repository/src/user.repository';
import { CreateUserUC } from '../../../usecase/src/create-user.usecase';
import { CreateUserInModel } from '../../../contract/src/in/create-user-in.model';
import { UserOut } from '../../../contract/src/out/user-out.model';
import { OAuth2Client } from 'google-auth-library';
import { AuthWithGoogleInModel } from 'src/contract/src/in/auth-with-google-in.model';
import { UpdateUserByIdUC } from 'src/usecase/src/update-user-by-id.usecase';
import { FindUserByIdUC } from 'src/usecase/src/find-user-by-id.usecase';
import { AuthService } from '../auth.service';
import { randomBytes } from 'crypto';
import { hash } from 'bcrypt';
import { EmailService } from '../email.service';
export class UserServiceImpl implements UserService {
  private createUserUC: CreateUserUC;
  private findUserByEmailUC: FindUserByEmailUC;
  private updateUserByIdUC: UpdateUserByIdUC;
  private findUserByIdUC: FindUserByIdUC;
  private readonly googleClient: OAuth2Client;
  private readonly googleClientId: string;
  private readonly logger = new Logger(UserServiceImpl.name);
  constructor(
    @Inject('UserRepository') private userRepository: UserRepository,
    @Inject('AuthService') private authService: AuthService,
    @Inject('EmailService') private emailService: EmailService,
  ) {
    this.createUserUC = CreateUserUC.getInstance();
    this.findUserByEmailUC = FindUserByEmailUC.getInstance();
    this.googleClientId = process.env.GOOGLE_CLIENT_ID;
    if (!this.googleClientId) {
      throw new Error(
        'GOOGLE_CLIENT_ID no está definido en las variables de entorno.',
      );
    }
    this.googleClient = new OAuth2Client(this.googleClientId);
    this.updateUserByIdUC = UpdateUserByIdUC.getInstance();
    this.findUserByIdUC = FindUserByIdUC.getInstance();
  }

  async createUser(body: CreateUserInModel): Promise<UserOut> {
    const userExists = await this.findUserByEmailUC.exec(
      this.userRepository,
      body.email,
    );

    if (userExists) {
      throw new Error('User already exists');
    }

    const hashedPassword = await this.authService.hashPassword(body.password);

    const activationCode = randomBytes(3).toString('hex').toUpperCase();

    const activationHash = await hash(
      activationCode,
      parseInt(process.env.HASH_SALT || '10') || 10,
    );

    const user = await this.createUserUC.exec(this.userRepository, {
      ...body,
      email: body.email.toLowerCase(),
      activationHash,
      password: hashedPassword,
    });

    const emailToSend = body.email.toLowerCase();
    const userName = body.firstName || emailToSend.split('@')[0];

    try {
      await this.emailService.sendActivationEmail(
        emailToSend,
        activationCode,
        userName,
      );

      this.logger.log(`Activation email sent successfully to ${emailToSend}`);
      this.logger.debug(
        `Activation code for ${emailToSend}: ${activationCode}`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to send activation email to ${emailToSend}:`,
        error,
      );
    }

    return user;
  }

  async createUserWithGoogle(body?: AuthWithGoogleInModel): Promise<UserOut> {
    const ticket = await this.googleClient.verifyIdToken({
      idToken: body.idToken,
      audience: this.googleClientId,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      throw new Error('Token de Google inválido o no contiene email.');
    }
    const userExists = await this.findUserByEmailUC.exec(
      this.userRepository,
      payload.email,
    );
    if (userExists) {
      return userExists;
    }
    const { sub, email, given_name, family_name, picture } = payload;
    const user = await this.createUserUC.exec(this.userRepository, {
      googleId: sub,
      email,
      firstName: given_name,
      lastName: family_name,
      password: '',
      avatar: picture,
      city: '',
    });
    return user;
  }

  async updateUserById(id: string, body: UpdateUserByIdIn): Promise<UserOut> {
    const user = await this.updateUserByIdUC.exec(
      this.userRepository,
      id,
      body,
    );
    return user;
  }

  async findUserById(id: string): Promise<UserOut> {
    const user = await this.findUserByIdUC.exec(this.userRepository, id);
    return user;
  }
}
