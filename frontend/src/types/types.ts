import { CITIES, Sorting, TYPES } from '../const';

export type CityName = typeof CITIES[number];
export type Type = typeof TYPES[number];
export type SortName = keyof typeof Sorting;

export type Location = {
  latitude: number;
  longitude: number;
};

export type City = {
  name: CityName;
  location: Location;
};

export type OfferPreview = {
  id: string;
  price: number;
  name: string;
  housingType: Type;
  isFavorite: boolean;
  publicationDate: string;
  city: CityName;
  previewImage: string;
  isPremium: boolean;
  rating: number;
  commentsCount: number;
};

export type OfferDetailResponse = OfferPreview & {
  description: string;
  photos: string[];
  bedrooms: number;
  maxAdults: number;
  goods: string[];
  author: string;
  location: Location;
};

export type User = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
  email: string;
};

export type UserAuth = Pick<User, 'email'> & { password: string };
export type CommentAuth = Pick<Comment, 'comment' | 'rating'> &
  Pick<Offer, 'id'>;
export type FavoriteAuth = Pick<Offer, 'id'> & { status: 1 | 0 };
export type UserRegister = Omit<User, 'avatarUrl'> &
  Pick<UserAuth, 'password'> & { avatar?: File };

export type Comment = {
  id: string;
  comment: string;
  date: string;
  rating: number;
  user: Pick<User, 'name' | 'avatarUrl'>;
};

export type CommentResponse = {
  id: string;
  text: string;
  rating: number;
  publicationDate: string;
  author: Pick<User, 'name' | 'avatarUrl'>;
};

export type Offer = {
  id: string;
  price: number;
  rating: number;
  title: string;
  isPremium: boolean;
  isFavorite: boolean;
  city: City;
  location: Location;
  previewImage: string;
  type: Type;
  bedrooms: number;
  description: string;
  goods: string[];
  host?: User;
  author?: string;
  images: string[];
  maxAdults: number;
};

export type OfferDetails = Offer & {
  author: string;
  publicationDate: string;
  commentsCount: number;
};

export type OfferCardPreview = Pick<
  Offer,
  'id' | 'price' | 'rating' | 'isPremium' | 'isFavorite' | 'previewImage'
> & {
  title: string;
  type: Type;
  city: CityName;
  publicationDate: string;
  commentsCount: number;
};

export type NewOffer = {
  title: string;
  description: string;
  city: City;
  previewImage: string;
  isPremium: boolean;
  type: Type;
  bedrooms: number;
  maxAdults: number;
  price: number;
  goods: string[];
  location: Location;
};
