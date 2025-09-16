import { OAuth2Client } from 'google-auth-library';
import { UserRepository } from '../../repository/src/user.repository';
import { UserOut } from '../../contract/src/out/user-out.model';
import { CreateUserUC } from './create-user.usecase';

export class AuthWithGoogleUC {
  private static instance: AuthWithGoogleUC;
  private readonly googleClient: OAuth2Client;
  private readonly googleClientId: string;

  private constructor() {
    this.googleClientId = process.env.GOOGLE_CLIENT_ID;
    if (!this.googleClientId) {
      throw new Error(
        'GOOGLE_CLIENT_ID no está definido en las variables de entorno.',
      );
    }
    this.googleClient = new OAuth2Client(this.googleClientId);
  }

  async exec(
    repository: UserRepository,
    idToken: string,
  ): Promise<{ user: UserOut }> {
    const ticket = await this.googleClient.verifyIdToken({
      idToken,
      audience: this.googleClientId,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      throw new Error('Token de Google inválido o no contiene email.');
    }

    const { sub, email, given_name, family_name, picture } = payload;

    let user = await repository.findUserByEmail(email);

    if (!user) {
      const createUserCase = CreateUserUC.getInstance();

      user = await createUserCase.exec(repository, {
        googleId: sub,
        email,
        firstName: given_name,
        lastName: family_name,
        password: '',
        avatar: picture,
        city: '',
      });
    }

    return { user };
  }

  static getInstance(): AuthWithGoogleUC {
    if (!this.instance) {
      this.instance = new AuthWithGoogleUC();
    }
    return this.instance;
  }
}
