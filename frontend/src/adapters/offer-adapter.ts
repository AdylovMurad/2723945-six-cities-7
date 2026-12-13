import { CityLocation } from '../const';
import type { OfferCardPreview, OfferDetailResponse, OfferDetails, OfferPreview } from '../types/types';

export const adaptOfferPreview = (offer: OfferPreview): OfferCardPreview => ({
  id: offer.id,
  price: offer.price,
  rating: offer.rating,
  title: offer.name,
  isPremium: offer.isPremium,
  isFavorite: offer.isFavorite,
  previewImage: offer.previewImage,
  type: offer.housingType,
  city: offer.city,
  publicationDate: offer.publicationDate,
  commentsCount: offer.commentsCount,
});

export const adaptOfferDetails = (offer: OfferDetailResponse): OfferDetails => ({
  id: offer.id,
  price: offer.price,
  rating: offer.rating,
  title: offer.name,
  isPremium: offer.isPremium,
  isFavorite: offer.isFavorite,
  city: {
    name: offer.city,
    location: CityLocation[offer.city],
  },
  location: offer.location,
  previewImage: offer.previewImage,
  type: offer.housingType,
  bedrooms: offer.bedrooms,
  description: offer.description,
  goods: offer.goods,
  author: offer.author,
  images: offer.photos,
  maxAdults: offer.maxAdults,
  publicationDate: offer.publicationDate,
  commentsCount: offer.commentsCount,
});
