import { Types } from 'mongoose';
import { inject, injectable } from 'inversify';
import { Component } from '../../shared/types/index.js';
import { Logger } from '../../shared/libs/logger/index.js';
import {CommentService, OfferService, UserService} from '../../shared/libs/services/index.js';
import { TokenService } from '../../shared/libs/auth/index.js';
import { Controller } from './controller.js';
import { Route } from './route.interface.js';
import { ObjectIdMiddleware } from '../middleware/objectid.middleware.js';
import { ValidateDtoMiddleware } from '../middleware/validate-dto.middleware.js';
import { ExistMiddleware } from '../middleware/exist.middleware.js';
import { AuthMiddleware } from '../middleware/auth.middleware.js';
import { CreateCommentDto } from '../../shared/libs/services/dto/create-comment.dto.js';

@injectable()
export class CommentController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.CommentService) private readonly commentService: CommentService,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.TokenService) private readonly tokenService: TokenService,
  ) {
    super(logger);
  }

  public configureRoutes(): Route[] {
    return [
      {
        path: '/offers/:offerId/comments',
        method: 'get',
        middlewares: [
          new ObjectIdMiddleware(),
          new ExistMiddleware(this.offerService, 'offerId', 'offer'),
        ],
        handler: async (req, res) => {
          const offerId = req.params.offerId as string;
          const comments = await this.commentService.findByOfferId(offerId);
          this.ok(res, comments);
        },
      },
      {
        path: '/offers/:offerId/comments',
        method: 'post',
        middlewares: [
          new AuthMiddleware(this.tokenService, this.userService),
          new ObjectIdMiddleware(),
          new ValidateDtoMiddleware(CreateCommentDto),
          new ExistMiddleware(this.offerService, 'offerId', 'offer'),
        ],
        handler: async (req, res) => {
          const offerId = req.params.offerId as string;
          const userId = res.locals.user._id.toString();

          const comment = await this.commentService.create({
            ...req.body,
            author: new Types.ObjectId(userId),
            offer: new Types.ObjectId(offerId),
          });

          this.created(res, comment);
        },
      },
    ];
  }
}
