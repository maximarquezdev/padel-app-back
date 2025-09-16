import { UserOut } from 'src/contract/src/out/user-out.model';

export interface AuthService {
  hashPassword(password: string): Promise<string>;

  comparePassword(plainPassword: string, hash: string): Promise<boolean>;

  authWithCredentials(email: string, password: string): Promise<UserOut>;

  authWithGoogle: (idToken: string) => Promise<UserOut>;

  changePassword: (id: string, password: string) => Promise<UserOut>;
}
