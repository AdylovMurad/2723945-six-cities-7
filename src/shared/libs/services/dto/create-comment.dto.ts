import { IsInt, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { Ref } from '@typegoose/typegoose';

import { UserEntity } from '../../models/user/user.entity.js';
import { OfferEntity } from '../../models/offer/offer.entity.js';

export class CreateCommentDto {
  @IsString()
  @MinLength(5)
  @MaxLength(1024)
  public text!: string;

  @IsInt()
  @Min(1)
  @Max(5)
  public rating!: number;

  public author!: Ref<UserEntity>;
  public offer!: Ref<OfferEntity>;
}
