import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Middleware } from './middleware.interface.js';
import { TokenService } from '../../shared/libs/auth/index.js';
import { UserService } from '../../shared/libs/services/index.js';
import { HttpError } from '../filters/http-error.js';

export class AnonymousMiddleware implements Middleware {
  constructor(
    private readonly tokenService: TokenService,
    private readonly userService: UserService,
  ) {}

  public async execute(
    req: Request,
    _res: Response,
    next: NextFunction,
  ): Promise<void> {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return next();
    }

    if (!authorization.startsWith('Bearer ')) {
      return next(
        new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid authorization header'),
      );
    }

    try {
      const token = authorization.slice(7);
      const userId = await this.tokenService.verifyToken(token);
      const user = await this.userService.findById(userId);

      if (user) {
        return next(
          new HttpError(
            StatusCodes.FORBIDDEN,
            'Authorized users cannot register',
          ),
        );
      }

      return next();
    } catch {
      return next(
        new HttpError(StatusCodes.UNAUTHORIZED, 'Invalid token'),
      );
    }
  }
}
