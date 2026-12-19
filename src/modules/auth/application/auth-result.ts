import { User } from '../../users/domain/user.entity';
import { TokenService } from './ports/token-service';

export type AuthenticatedUser = {
  id: string;
  email: string;
  name: string;
};

export type AuthResult = {
  accessToken: string;
  user: AuthenticatedUser;
};

export function toAuthenticatedUser(user: User): AuthenticatedUser {
  return { id: user.id, email: user.email, name: user.name };
}

export function buildAuthResult(
  user: User,
  tokenService: TokenService,
): AuthResult {
  return {
    accessToken: tokenService.sign({ sub: user.id, email: user.email }),
    user: toAuthenticatedUser(user),
  };
}
