import { SignJWT, jwtVerify } from 'jose';
import { Config, RestSchema } from '../config/index.js';
import { injectable, inject } from 'inversify';
import { Component } from '../../types/index.js';

@injectable()
export class TokenService {
  private readonly secretKey: Uint8Array;

  constructor(
    @inject(Component.Config) config: Config<RestSchema>,
  ) {
    this.secretKey = new TextEncoder().encode(config.get('tokenSecret'));
  }

  public async createToken(userId: string): Promise<string> {
    return new SignJWT({ userId })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(this.secretKey);
  }

  public async verifyToken(token: string): Promise<string> {
    const { payload } = await jwtVerify(token, this.secretKey);

    if (typeof payload.userId !== 'string') {
      throw new Error('Invalid token payload');
    }

    return payload.userId;
  }
}
