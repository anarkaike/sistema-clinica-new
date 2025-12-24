import { User } from '@modules/users/domain/model';

export interface UserProfessional extends User {
  user_professional_id: number;
  bio: string | null;
  specialization: string | null;
  license_number: string | null;
  created_at: string;
  deleted_at: string | null;
}
