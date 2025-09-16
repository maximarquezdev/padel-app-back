import { UserOut } from 'src/contract/src/out/user-out.model';

export interface GoogleAuthService {
  authWithGoogle: (idToken: string) => Promise<UserOut>;
}
