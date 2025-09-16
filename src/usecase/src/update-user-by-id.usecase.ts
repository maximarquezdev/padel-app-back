import { UpdateUserByIdIn } from './../../contract/src/in/update-user-by-id-in.model';
import { UserRepository } from '../../repository/src/user.repository';
import { UserOut } from '../../contract/src/out/user-out.model';

export class UpdateUserByIdUC {
  private static instance: UpdateUserByIdUC;

  async exec(
    repository: UserRepository,
    id: string,
    body: UpdateUserByIdIn,
  ): Promise<UserOut> {
    return repository.updateUserById(id, body);
  }

  static getInstance(): UpdateUserByIdUC {
    if (this.instance == null) return new UpdateUserByIdUC();
    return this.instance;
  }
}
