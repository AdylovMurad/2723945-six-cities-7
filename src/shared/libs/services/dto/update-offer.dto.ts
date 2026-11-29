import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
  ArrayMinSize,
  ArrayMaxSize,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import {
  Goods,
  HousingType,
  HOUSING_TYPES,
  GOODS_VALUES,
} from '../../../../types/offer.type.js';

import { City, CITY_NAMES } from '../../../../types/city.type.js';
import { LocationDto } from '../../../../rest/controllers/dto/location.dto.js';

export class UpdateOfferDto {
  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(100)
  public name?: string;

  @IsOptional()
  @IsString()
  @MinLength(20)
  @MaxLength(1024)
  public description?: string;

  @IsOptional()
  @IsIn(CITY_NAMES)
  public city?: City;

  @IsOptional()
  @IsUrl()
  public previewImage?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(6)
  @ArrayMaxSize(6)
  @IsUrl({}, { each: true })
  public photos?: string[];

  @IsOptional()
  @IsBoolean()
  public isPremium?: boolean;

  @IsOptional()
  @IsIn(HOUSING_TYPES)
  public housingType?: HousingType;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8)
  public bedrooms?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  public maxAdults?: number;

  @IsOptional()
  @IsInt()
  @Min(100)
  @Max(100000)
  public price?: number;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsIn(GOODS_VALUES, { each: true })
  public goods?: Goods[];

  @IsOptional()
  @ValidateNested()
  @Type(() => LocationDto)
  public location?: LocationDto;
}
