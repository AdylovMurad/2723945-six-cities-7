import { NextFunction, Request, Response } from 'express';
import { Middleware } from '../middleware/middleware.interface.js';

export type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface Route {
  path: string;
  method: HttpMethod;
  handler: (
    req: Request,
    res: Response,
    next: NextFunction
  ) => void | Promise<void>;
  middlewares?: Middleware[];
}
