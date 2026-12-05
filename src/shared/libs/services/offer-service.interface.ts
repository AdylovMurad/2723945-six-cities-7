import { OfferEntity } from '../models/index.js';
import { CreateOfferDto } from './dto/create-offer.dto.js';
import { UpdateOfferDto } from './dto/update-offer.dto.js';
import { City } from '../../../types/city.type.js';
import { DatabaseService } from './database-service.interface.js';

export interface OfferService extends DatabaseService<OfferEntity> {
  create(offer: CreateOfferDto): Promise<OfferEntity>;
  update(id: string, offer: UpdateOfferDto): Promise<OfferEntity | null>;
  findAll(count?: number, userId?: string): Promise<OfferEntity[]>;
  delete(id: string): Promise<OfferEntity | null>;
  findPremiumByCity(city: City): Promise<OfferEntity[]>;
}
