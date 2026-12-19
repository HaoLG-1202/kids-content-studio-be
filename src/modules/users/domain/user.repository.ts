import { User } from './user.entity';

export type CreateUserData = {
  name: string;
  email: string;
  passwordHash: string;
};

export abstract class UserRepository {
  abstract findById(id: string): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract findAll(): Promise<User[]>;
  abstract create(data: CreateUserData): Promise<User>;
}
