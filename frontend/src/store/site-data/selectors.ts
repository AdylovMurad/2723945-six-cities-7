import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import type { Offer, OfferCardPreview, Comment, SortName } from '../../types/types';
import { MAX_COMMENTS, StoreSlice, SubmitStatus } from '../../const';
import { getCity, getSorting } from '../site-process/selectors';

export const getIsOffersLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isOffersLoading;
export const getOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): OfferCardPreview[] => SITE_DATA.offers;

export const getIsFavoriteOffersLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isFavoriteOffersLoading;
export const getFavoriteOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.favoriteOffers;

export const getIsOfferLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isOfferLoading;
export const getOffer = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer | null => SITE_DATA.offer;

export const getPremiumOffers = ({ [StoreSlice.SiteData]: SITE_DATA }: State): OfferCardPreview[] => SITE_DATA.premiumOffers;
export const getComments = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Comment[] => SITE_DATA.comments;
export const getCommentStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): SubmitStatus => SITE_DATA.commentStatus;

const compareOffers: Record<SortName, (first: OfferCardPreview, second: OfferCardPreview) => number> = {
  Popular: () => 0,
  PriceIncrease: (first, second) => first.price - second.price,
  PriceDecrease: (first, second) => second.price - first.price,
  TopRated: (first, second) => second.rating - first.rating,
};

export const selectOffers = createSelector(
  [getOffers, getCity, getSorting],
  (offers, city, sorting) => offers.filter((offer) => offer.city === city.name).sort(compareOffers[sorting])
);

export const selectComments = createSelector(
  [getComments],
  (comments) => [...comments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, MAX_COMMENTS)
);
