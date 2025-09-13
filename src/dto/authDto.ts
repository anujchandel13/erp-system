import { Expose, Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  Matches
} from 'class-validator';
import { email } from '../helpers/regex';



export class LoginDTO {
  @Expose()
  @IsNotEmpty({ message: 'EMAIL_REQUIRED' })
  @IsEmail()
  @Matches(email.regex, { message: 'VALID_EMAIL' })
  @Transform(({ value }) => {
    return value?.toLowerCase();
  })
  email!: string;

  @Expose()
  @IsNotEmpty({ message: 'PASSWORD_REQUIRED' })
  password!: string;
}
