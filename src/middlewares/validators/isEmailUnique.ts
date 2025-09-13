import {
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

import * as UserModel from '../../repositories/userRepository';
import { makeCustomValidatorDecorator } from './commonValidationRules';
@ValidatorConstraint({ async: true })
export class IsEmailUniqueConstraint implements ValidatorConstraintInterface {
  async validate(email: string) {
    
    return !(await UserModel.findUserByEmail(email));
  }
  defaultMessage() {
    return 'EMAIL_ALREADY_EXISTS';
  }
}

export const IsEmailUnique = (options?: ValidationOptions) =>
  makeCustomValidatorDecorator(IsEmailUniqueConstraint, options);
