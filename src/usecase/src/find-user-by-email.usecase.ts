import { UserRepository } from '../../repository/src/user.repository';
import { UserOut } from '../../contract/src/out/user-out.model';

export class FindUserByEmailUC {
  private static instance: FindUserByEmailUC;

  async exec(repository: UserRepository, email: string): Promise<UserOut> {
    return repository.findUserByEmail(email);
  }

  static getInstance(): FindUserByEmailUC {
    if (this.instance == null) return new FindUserByEmailUC();
    return this.instance;
  }
}
