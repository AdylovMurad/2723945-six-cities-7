import { Request, Response, NextFunction } from 'express';
import { Middleware } from './middleware.interface.js';
import { TokenService } from '../../shared/libs/auth/index.js';
import { UserService } from '../../shared/libs/services/index.js';

export class OptionalAuthMiddleware implements Middleware {
  constructor(
    private readonly tokenService: TokenService,
    private readonly userService: UserService,
  ) {}

  public async execute(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
      return next();
    }

    try {
      const token = authorization.slice(7);
      const userId = await this.tokenService.verifyToken(token);
      const user = await this.userService.findById(userId);

      if (user) {
        res.locals.user = user;
      }

      return next();
    } catch (error) {
      return next(error);
    }
  }
}
