export class UserOut {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  status: string;
  emailVerified: boolean;
  city: string;
  activationHash: string;
  phone?: string;
  googleId?: string;
  avatar?: string;
  password?: string;
}
