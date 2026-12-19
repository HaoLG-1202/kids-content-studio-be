export type TokenPayload = {
  sub: string;
  email: string;
};

export abstract class TokenService {
  abstract sign(payload: TokenPayload): string;
}
