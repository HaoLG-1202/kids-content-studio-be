import { User } from '../../../users/domain/user.entity';
import {
  CreateUserData,
  UserRepository,
} from '../../../users/domain/user.repository';
import { EmailAlreadyRegisteredError } from '../../domain/auth.errors';
import { PasswordHasher } from '../ports/password-hasher';
import { TokenPayload, TokenService } from '../ports/token-service';
import { RegisterUseCase } from './register.use-case';

class InMemoryUserRepository extends UserRepository {
  users: User[] = [];

  findById(id: string) {
    return Promise.resolve(this.users.find((u) => u.id === id) ?? null);
  }

  findByEmail(email: string) {
    return Promise.resolve(this.users.find((u) => u.email === email) ?? null);
  }

  findAll() {
    return Promise.resolve(this.users);
  }

  create(data: CreateUserData) {
    const now = new Date();
    const user = new User({
      id: `user-${this.users.length + 1}`,
      ...data,
      createdAt: now,
      updatedAt: now,
    });
    this.users.push(user);
    return Promise.resolve(user);
  }
}

class FakePasswordHasher extends PasswordHasher {
  hash(plain: string) {
    return Promise.resolve(`hashed:${plain}`);
  }

  compare(plain: string, hash: string) {
    return Promise.resolve(hash === `hashed:${plain}`);
  }
}

class FakeTokenService extends TokenService {
  sign(payload: TokenPayload) {
    return `token:${payload.sub}`;
  }
}

describe('RegisterUseCase', () => {
  let users: InMemoryUserRepository;
  let useCase: RegisterUseCase;

  beforeEach(() => {
    users = new InMemoryUserRepository();
    useCase = new RegisterUseCase(
      users,
      new FakePasswordHasher(),
      new FakeTokenService(),
    );
  });

  it('creates a user with normalized email and hashed password', async () => {
    const result = await useCase.execute({
      name: '  Nguyen Van A ',
      email: ' User@Example.com ',
      password: 'Password1!',
    });

    expect(result).toEqual({
      accessToken: 'token:user-1',
      user: { id: 'user-1', email: 'user@example.com', name: 'Nguyen Van A' },
    });
    expect(users.users[0].passwordHash).toBe('hashed:Password1!');
  });

  it('rejects an email that is already registered', async () => {
    await useCase.execute({
      name: 'A',
      email: 'user@example.com',
      password: 'Password1!',
    });

    await expect(
      useCase.execute({
        name: 'B',
        email: 'USER@example.com',
        password: 'Password1!',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyRegisteredError);
  });
});
