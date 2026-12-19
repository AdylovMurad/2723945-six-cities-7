import { Request, Response, NextFunction } from 'express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { HttpError } from '../filters/http-error.js';
import { StatusCodes } from 'http-status-codes';

type Constructor<T> = new () => T;

export class ValidateDtoMiddleware<T extends object> {
  constructor(private readonly dto: Constructor<T>) { }

  public async execute(req: Request, _res: Response, next: NextFunction): Promise<void> {
    try {
      const dtoInstance = plainToInstance(this.dto, req.body);
      const errors = await validate(dtoInstance, { whitelist: true });

      if (errors.length > 0) {
        const message = errors
          .map((error) => Object.values(error.constraints ?? {}).join(', '))
          .join('; ');

        return next(new HttpError(StatusCodes.BAD_REQUEST, 'Validation failed', message));
      }

      req.body = dtoInstance;
      return next();
    } catch (error) {
      return next(error);
    }
  }
}
