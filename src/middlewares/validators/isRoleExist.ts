import {
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

import * as roleRepository from '../../repositories/roleRepository';
import { makeCustomValidatorDecorator } from './commonValidationRules';

@ValidatorConstraint({ async: true })
export class IsRoleExistConstraint implements ValidatorConstraintInterface {
  async validate(roleId: number) {
    const role = await roleRepository.findRoleById(roleId);
    if (!role) return false;
    return true;
  }
  defaultMessage() {
    return 'INVALID_ROLE_ID';
  }
}

export const IsRoleExist = (options?: ValidationOptions) =>
  makeCustomValidatorDecorator(IsRoleExistConstraint, options);
