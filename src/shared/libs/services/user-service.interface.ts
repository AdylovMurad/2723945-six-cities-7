import { OfferEntity, UserDocument } from '../models/index.js';
import { CreateUserDto } from './dto/index.js';
import { DatabaseService } from './database-service.interface.js';

export interface UserService extends DatabaseService<UserDocument> {
  findByEmail(email: string): Promise<UserDocument | null>;
  create(user: CreateUserDto): Promise<UserDocument>;
  findOrCreate(user: CreateUserDto): Promise<UserDocument>;
  addToFavorites(userId: string, offerId: string): Promise<UserDocument | null>;
  removeFromFavorites(userId: string, offerId: string): Promise<UserDocument | null>;
  findFavoriteOffers(userId: string): Promise<OfferEntity[]>;
  findByEmailWithPassword(email: string): Promise<UserDocument | null>;
  verifyUser(email: string, password: string, salt: string): Promise<UserDocument | null>;
  updateAvatarUrl(userId: string, avatarUrl: string): Promise<UserDocument | null>;
  findFavoriteOfferIds(userId: string): Promise<string[]>;
}
