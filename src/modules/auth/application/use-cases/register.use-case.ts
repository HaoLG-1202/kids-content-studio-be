import { Injectable } from '@nestjs/common';
import { User } from '../../../users/domain/user.entity';
import { UserRepository } from '../../../users/domain/user.repository';
import { EmailAlreadyRegisteredError } from '../../domain/auth.errors';
import { AuthResult, buildAuthResult } from '../auth-result';
import { PasswordHasher } from '../ports/password-hasher';
import { TokenService } from '../ports/token-service';

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(input: RegisterInput): Promise<AuthResult> {
    const email = User.normalizeEmail(input.email);
    const existing = await this.userRepository.findByEmail(email);

    if (existing) {
      throw new EmailAlreadyRegisteredError();
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = await this.userRepository.create({
      name: input.name.trim(),
      email,
      passwordHash,
    });

    return buildAuthResult(user, this.tokenService);
  }
}
