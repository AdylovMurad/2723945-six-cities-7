import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  Matches,
} from 'class-validator';

import {
  UserType,
  USER_TYPES,
} from '../../../../types/user.type.js';

export class CreateUserDto {
  @IsString()
  @Length(1, 15)
  public name!: string;

  @IsEmail()
  public email!: string;

  @IsString()
  @Length(6, 12)
  public password!: string;

  @IsIn(USER_TYPES)
  public type!: UserType;

  @IsOptional()
  @IsString()
  @IsUrl()
  @Matches(/\.(jpg|png)$/i, {
    message: 'Avatar must be a JPG or PNG image',
  })
  public avatarUrl?: string;
}
