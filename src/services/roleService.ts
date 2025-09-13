import { RoleWithoutTimestamps } from '../types/roles';
import { handleAsHttpException } from '../helpers/handleException';
import * as roleRepository from '../repositories/roleRepository';
export const getRoles = async (
): Promise<RoleWithoutTimestamps[] | null> => {
  try {
    return await roleRepository.findAll();

  } catch (error: any) {
    throw handleAsHttpException(error);
  }
};

