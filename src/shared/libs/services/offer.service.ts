import { inject, injectable } from 'inversify';
import { Component } from '../../types/index.js';
import { OfferDocument, OfferEntity } from '../models/index.js';
import { OfferRepository } from '../repositories/index.js';
import { OfferService } from './offer-service.interface.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { City } from '../../../types/city.type.js';
import { CommentService } from './comment-service.interface.js';
import { UserService } from './user-service.interface.js';

@injectable()
export class DefaultOfferService implements OfferService {
  constructor(
    @inject(Component.OfferRepository) private readonly offerRepository: OfferRepository,
    @inject(Component.CommentService) private readonly commentService: CommentService,
    @inject(Component.UserService) private readonly userService: UserService,
  ) { }

  public async create(offer: CreateOfferDto): Promise<OfferEntity> {
    return this.offerRepository.create({
      ...offer,
      rating: 0,
      commentsCount: 0,
    });
  }

  public async update(id: string, offer: UpdateOfferDto): Promise<OfferEntity | null> {
    return this.offerRepository.update(id, offer);
  }

  public async findById(id: string): Promise<OfferEntity | null> {
    return this.offerRepository.findById(id);
  }

  public async findAll(count?: number, userId?: string): Promise<OfferEntity[]> {
    const offers = await this.offerRepository.findAll(count);

    const favoriteIds = userId
      ? new Set(await this.userService.findFavoriteOfferIds(userId))
      : new Set<string>();

    return offers.map((offer) => {
      const offerObject = (offer as OfferDocument).toObject();

      return {
        ...offerObject,
        isFavorite: favoriteIds.has(offerObject._id.toString()),
      };
    }) as OfferEntity[];
  }

  public async delete(id: string): Promise<OfferEntity | null> {
    const deletedOffer = await this.offerRepository.delete(id);

    if (deletedOffer) {
      await this.commentService.deleteByOfferId(id);
    }

    return deletedOffer;
  }

  public async findPremiumByCity(city: City): Promise<OfferEntity[]> {
    return this.offerRepository.findPremiumByCity(city);
  }
}
