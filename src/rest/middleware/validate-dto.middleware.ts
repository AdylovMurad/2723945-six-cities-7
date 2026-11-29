import { Request, Response, NextFunction } from 'express';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { HttpError } from '../filters/http-error.js';
import { StatusCodes } from 'http-status-codes';

type Constructor<T> = new () => T;

export class ValidateDtoMiddleware<T extends object> {
  constructor(private readonly dto: Constructor<T>) {}

  public execute(req: Request, _res: Response, next: NextFunction): void {
    const dtoInstance = plainToInstance(this.dto, req.body);

    validate(dtoInstance, { whitelist: true })
      .then((errors) => {
        if (errors.length > 0) {
          const message = errors
            .map((error) => Object.values(error.constraints ?? {}).join(', '))
            .join('; ');

          next(new HttpError(StatusCodes.BAD_REQUEST, 'Validation failed', message));
          return;
        }

        req.body = dtoInstance;
        next();
      })
      .catch(next);
  }
}
