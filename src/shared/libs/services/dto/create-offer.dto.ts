import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
  ArrayMinSize,
  ArrayMaxSize,
  IsDate,
  ValidateNested,
} from 'class-validator';

import {
  Goods,
  HousingType,
  HOUSING_TYPES,
  GOODS_VALUES,
} from '../../../../types/offer.type.js';

import { City, CITY_NAMES } from '../../../../types/city.type.js';
import { Ref } from '@typegoose/typegoose';
import { UserEntity } from '../../models/user/user.entity.js';
import { Type } from 'class-transformer';
import { LocationDto } from '../../../../rest/controllers/dto/location.dto.js';

export class CreateOfferDto {
  @IsString()
  @MinLength(10)
  @MaxLength(100)
  public name!: string;

  @IsString()
  @MinLength(20)
  @MaxLength(1024)
  public description!: string;

  @Type(() => Date)
  @IsDate()
  public publicationDate!: Date;

  @IsIn(CITY_NAMES)
  public city!: City;

  @IsUrl()
  public previewImage!: string;

  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  @IsUrl({}, { each: true })
  public photos!: string[];

  @IsBoolean()
  public isPremium!: boolean;

  @IsIn(HOUSING_TYPES)
  public housingType!: HousingType;

  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms!: number;

  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults!: number;

  @IsInt()
  @Min(100)
  @Max(100000)
  public price!: number;

  @IsArray()
  @ArrayMinSize(1)
  @IsIn(GOODS_VALUES, { each: true })
  public goods!: Goods[];

  public author!: Ref<UserEntity>;

  @ValidateNested()
  @Type(() => LocationDto)
  public location!: LocationDto;
}
