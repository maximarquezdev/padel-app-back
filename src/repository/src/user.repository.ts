import { UpdateUserByIdIn } from 'src/contract/src/in/update-user-by-id-in.model';
import { CreateUserInModel } from '../../contract/src/in/create-user-in.model';
import { UserOut } from '../../contract/src/out/user-out.model';

export interface UserRepository {
  createUser: (body: CreateUserInModel) => Promise<UserOut>;
  findUserByEmail: (email: string) => Promise<UserOut>;
  updateUserById: (id: string, body: UpdateUserByIdIn) => Promise<UserOut>;
  findUserById: (id: string) => Promise<UserOut>;
}
