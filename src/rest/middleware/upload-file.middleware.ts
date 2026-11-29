import multer from 'multer';
import { nanoid } from 'nanoid';
import mime from 'mime-types';
import { extname } from 'node:path';
import { Request, Response, NextFunction, RequestHandler, } from 'express';

import { Config, RestSchema } from '../../shared/libs/config/index.js';
import { Middleware } from './middleware.interface.js';

export class UploadFileMiddleware implements Middleware {
  private readonly upload: RequestHandler;

  constructor(config: Config<RestSchema>) {
    const uploadDirectory = config.get('uploadDirectory');

    this.upload = multer({
      storage: multer.diskStorage({
        destination: uploadDirectory,
        filename: (_req, file, callback) => {
          const extension = mime.extension(file.mimetype);

          callback(
            null,
            `${nanoid()}${extension ? `.${extension}` : extname(file.originalname)}`,
          );
        },
      }),
      fileFilter: (_req, file, callback) => {
        const allowedMimeTypes = ['image/jpeg', 'image/png'];

        if (allowedMimeTypes.includes(file.mimetype)) {
          return callback(null, true);
        }

        return callback(null, false);
      },
    }).single('avatar');
  }

  public execute(
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    this.upload(req, res, next);
  }
}
