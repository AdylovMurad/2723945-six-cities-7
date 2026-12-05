import { inject, injectable } from 'inversify';
import { plainToInstance } from 'class-transformer';
import { StatusCodes } from 'http-status-codes';
import { Component } from '../../shared/types/index.js';
import { Logger } from '../../shared/libs/logger/index.js';
import { OfferService, UserService } from '../../shared/libs/services/index.js';
import { TokenService } from '../../shared/libs/auth/index.js';
import { Controller } from './controller.js';
import { Route } from './route.interface.js';
import { HttpError } from '../filters/http-error.js';
import { OfferPreviewRdo } from './dto/offer-preview.dto.js';
import { ObjectIdMiddleware } from '../middleware/objectid.middleware.js';
import { ExistMiddleware } from '../middleware/exist.middleware.js';
import { AuthMiddleware } from '../middleware/auth.middleware.js';

@injectable()
export class FavoriteController extends Controller {
  constructor(
    @inject(Component.Logger) logger: Logger,
    @inject(Component.UserService) private readonly userService: UserService,
    @inject(Component.OfferService) private readonly offerService: OfferService,
    @inject(Component.TokenService) private readonly tokenService: TokenService,
  ) {
    super(logger);
  }

  public configureRoutes(): Route[] {
    return [
      {
        path: '/favorites',
        method: 'get',
        middlewares: [
          new AuthMiddleware(this.tokenService, this.userService),
        ],
        handler: async (_req, res) => {
          const userId = res.locals.user._id.toString();
          const offers = await this.userService.findFavoriteOffers(userId);

          const offersPreview = plainToInstance(
            OfferPreviewRdo,
            offers,
            { excludeExtraneousValues: true },
          );

          offersPreview.forEach((offer) => {
            offer.isFavorite = true;
          });

          this.ok(res, offersPreview);
        },
      },
      {
        path: '/offers/:offerId/favorite',
        method: 'post',
        middlewares: [
          new AuthMiddleware(this.tokenService, this.userService),
          new ObjectIdMiddleware(),
          new ExistMiddleware(this.offerService, 'offerId', 'offer'),
        ],
        handler: async (req, res) => {
          const offerId = req.params.offerId as string;
          const userId = res.locals.user._id.toString();

          const user = await this.userService.addToFavorites(userId, offerId);

          if (!user) {
            throw new HttpError(StatusCodes.NOT_FOUND, 'User not found');
          }

          res.sendStatus(StatusCodes.CREATED);
        },
      },
      {
        path: '/offers/:offerId/favorite',
        method: 'delete',
        middlewares: [
          new AuthMiddleware(this.tokenService, this.userService),
          new ObjectIdMiddleware(),
          new ExistMiddleware(this.offerService, 'offerId', 'offer'),
        ],
        handler: async (req, res) => {
          const offerId = req.params.offerId as string;
          const userId = res.locals.user._id.toString();

          const user = await this.userService.removeFromFavorites(userId, offerId);

          if (!user) {
            throw new HttpError(StatusCodes.NOT_FOUND, 'User not found');
          }

          this.noContent(res);
        },
      },
    ];
  }
}
