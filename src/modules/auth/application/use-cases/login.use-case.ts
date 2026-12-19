import { Injectable } from '@nestjs/common';
import { User } from '../../../users/domain/user.entity';
import { UserRepository } from '../../../users/domain/user.repository';
import { InvalidCredentialsError } from '../../domain/auth.errors';
import { AuthResult, buildAuthResult } from '../auth-result';
import { PasswordHasher } from '../ports/password-hasher';
import { TokenService } from '../ports/token-service';

export type LoginInput = {
  email: string;
  password: string;
};

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(input: LoginInput): Promise<AuthResult> {
    const email = User.normalizeEmail(input.email);
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new InvalidCredentialsError();
    }

    const isPasswordValid = await this.passwordHasher.compare(
      input.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new InvalidCredentialsError();
    }

    return buildAuthResult(user, this.tokenService);
  }
}
