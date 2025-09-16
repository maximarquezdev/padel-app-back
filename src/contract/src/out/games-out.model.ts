import { UserOut } from './user-out.model';

export class GamesOut {
  id: string;
  gameType: string;
  date: Date;
  timeStart: Date;
  timeEnd: Date;
  price: string;
  city: string;
  address: string;
  private: boolean;
  description?: string;
  users?: UserOut[];
}
