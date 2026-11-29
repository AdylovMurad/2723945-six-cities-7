import { inject, injectable } from 'inversify';
import { StatusCodes } from 'http-status-codes';
import { Component } from '../../shared/types/index.js';
import { Logger } from '../../shared/libs/logger/index.js';
import { UserService } from '../../shared/libs/services/index.js';
import { CreateUserDto, LoginUserDto, } from '../../shared/libs/services/dto/index.js';
import { Controller } from './controller.js';
import { Route } from './route.interface.js';
import { Config, RestSchema } from '../../shared/libs/config/index.js';
import { createSHA256 } from '../../shared/helpers/index.js';
import { HttpError } from '../filters/http-error.js';
import { ValidateDtoMiddleware } from '../middleware/validate-dto.middleware.js';
import { ObjectIdMiddleware } from '../middleware/objectid.middleware.js';
import { ExistMiddleware } from '../middleware/exist.middleware.js';
import { UploadFileMiddleware } from '../middleware/upload-file.middleware.js';

@injectable()
export class UserController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.Config) private readonly config: Config<RestSchema>,
  ) {
    super(logger);
  }

  public configureRoutes(): Route[] {
    return [
      {
        path: '/register',
        method: 'post',
        middlewares: [new ValidateDtoMiddleware(CreateUserDto)],
        handler: async (req, res) => {
          const userDto = req.body as CreateUserDto;

          const existingUser = await this.userService.findByEmail(userDto.email);

          if (existingUser) {
            throw new HttpError(
              StatusCodes.CONFLICT,
              'User with this email already exists',
            );
          }

          const salt = this.config.get('salt');

          const user = await this.userService.create({
            ...userDto,
            password: createSHA256(userDto.password, salt),
          });

          this.created(res, {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            type: user.type,
            avatarUrl: user.avatarUrl,
          });
        },
      },
      {
        path: '/login',
        method: 'post',
        middlewares: [new ValidateDtoMiddleware(LoginUserDto)],
        handler: async (req, res) => {
          const loginDto = req.body as LoginUserDto;
          const salt = this.config.get('salt');

          const user = await this.userService.verifyUser(
            loginDto.email,
            loginDto.password,
            salt,
          );

          if (!user) {
            throw new HttpError(
              StatusCodes.UNAUTHORIZED,
              'Invalid email or password',
            );
          }

          this.ok(res, { token: 'temporary-token' });
        },
      },
      {
        path: '/:userId/avatar',
        method: 'post',
        middlewares: [
          new ObjectIdMiddleware(),
          new ExistMiddleware(this.userService, 'userId', 'user'),
          new UploadFileMiddleware(this.config),
        ],
        handler: async (req, res) => {
          const userId = req.params.userId;

          if (typeof userId !== 'string') {
            throw new HttpError(
              StatusCodes.BAD_REQUEST,
              'Invalid user ID',
            );
          }

          if (!req.file) {
            throw new HttpError(
              StatusCodes.BAD_REQUEST,
              'Avatar file is required',
            );
          }

          const avatarUrl = `/upload/${req.file.filename}`;

          const user = await this.userService.updateAvatarUrl(
            userId,
            avatarUrl,
          );

          if (!user) {
            throw new HttpError(StatusCodes.NOT_FOUND, 'User not found');
          }

          this.ok(res, {
            id: user._id.toString(),
            avatarUrl: user.avatarUrl,
          });
        },
      },
    ];
  }
}
