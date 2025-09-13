import { Expose, Transform } from 'class-transformer';
import {
  IsNotEmpty,
  Matches,
  MinLength
} from 'class-validator';
import { email, password } from '../helpers/regex';
import { IsEmailUnique } from '../middlewares/validators/isEmailUnique';
import { IsRoleExist } from '../middlewares/validators/isRoleExist';


export class CreateUserDTO {
  @Expose()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim();
    }
  })
  @IsNotEmpty({ message: 'NAME_REQUIRED' })
  name!: string;

  @Expose()
  @IsNotEmpty({ message: 'EMAIL_REQUIRED' })
  @Matches(email.regex, { message: 'VALID_EMAIL' })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim().toLowerCase();
    }
    return value;
  })
  @IsEmailUnique()
  email!: string;

  @Expose()
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim();
    }
  })
  @IsNotEmpty({ message: 'PASSWORD_REQUIRED' })
  @MinLength(8, { message: 'PASSWORD_LENGTH' })
  @Matches(password.regex, { message: 'WEAK_PASSWORD' })
  password!: string;

  @Expose()
  @IsNotEmpty({ message: 'ROLE_REQUIRED' })
  @IsRoleExist()
  roleId!: number;
}
