import { Request, Response, NextFunction } from 'express';
import { Middleware } from './middleware.interface.js';
import { DatabaseService } from '../../shared/libs/services/database-service.interface.js';
import { HttpError } from '../filters/http-error.js';
import { StatusCodes } from 'http-status-codes';

export class ExistMiddleware<T> implements Middleware {
  constructor(
    private readonly service: DatabaseService<T>,
    private readonly paramName: string,
    private readonly entityName: string,
  ) { }

  public async execute(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const id = req.params[this.paramName];

    if (typeof id !== 'string') {
      return next(
        new HttpError(StatusCodes.NOT_FOUND, `${this.entityName} not found`),
      );
    }

    try {
      const entity = await this.service.findById(id);

      if (!entity) {
        return next(
          new HttpError(StatusCodes.NOT_FOUND, `${this.entityName} not found`),
        );
      }

      res.locals[this.entityName] = entity;
      return next();
    } catch (error) {
      return next(error);
    }
  }
}
