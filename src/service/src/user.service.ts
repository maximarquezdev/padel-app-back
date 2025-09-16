import { UserOut } from 'src/contract/src/out/user-out.model';
import { CreateUserInModel } from '../../contract/src/in/create-user-in.model';
import { AuthWithGoogleInModel } from 'src/contract/src/in/auth-with-google-in.model';
import { UpdateUserByIdIn } from 'src/contract/src/in/update-user-by-id-in.model';

export interface UserService {
  createUser: (body: CreateUserInModel) => Promise<UserOut>;

  createUserWithGoogle: (body?: AuthWithGoogleInModel) => Promise<UserOut>;

  updateUserById: (id: string, body: UpdateUserByIdIn) => Promise<UserOut>;

  findUserById: (id: string) => Promise<UserOut>;
}
