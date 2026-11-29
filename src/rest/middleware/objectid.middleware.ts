import { injectable } from 'inversify';
import { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Middleware } from './middleware.interface.js';
import { HttpError } from '../filters/http-error.js';
import { StatusCodes } from 'http-status-codes';

@injectable()
export class ObjectIdMiddleware implements Middleware {
  public execute(req: Request, _res: Response, next: NextFunction): void {
    const ids = Object.entries(req.params)
      .filter(([key]) => key.toLowerCase().endsWith('id'));

    for (const [key, value] of ids) {
      if (typeof value !== 'string' || !Types.ObjectId.isValid(value)) {
        next(new HttpError(
          StatusCodes.BAD_REQUEST,
          `Invalid ${key}: ${value}`,
        ));
        return;
      }
    }

    next();
  }
}
