import { cryptPassword } from '../utils/hashing';
import { handleAsHttpException } from '../helpers/handleException';
import * as userRepository from '../repositories/userRepository';
import { IUser } from 'dto/userResponseDto';
import { HttpException } from '../exceptions/httpException';
import { HttpStatus } from '../helpers/common';


export const getProfile = async (
  userId: number,
): Promise<IUser | null> => {
  try {
    const getUserDetails = await userRepository.findUserById(userId, { withDeleted: true });

    if (!getUserDetails) {
      throw new HttpException('USER_NOT_AVAILABLE', HttpStatus.BAD_REQUEST);
    }
    const {company, role, ...userDetails} = getUserDetails;
     const profile = {
        ...userDetails,
        companyName: company?.name,
        roleName: role?.name,
      };
      
    return profile;
  } catch (error: any) {
    throw handleAsHttpException(error);
  }
};


export const createUser = async (
  userId: number,
  companyId: number,
  data: any
): Promise<IUser | null> => {
  try {
    const hashedPassword = await cryptPassword(data.password);
    const payload = {createdBy: userId, companyId, ...data, password: hashedPassword}
    return await userRepository.create(payload);

  } catch (error: any) {
    throw handleAsHttpException(error);
  }
};

export const findUsers = async(
  companyId: number,
  { skip, limit }: { skip: number; limit: number }
): Promise<{ records: IUser[]; totalCount: number }> => {
  try {
    const [records, totalCount] = await Promise.all([
      userRepository.findUsersByCompany(companyId, skip, limit),
      userRepository.usersCountByCompany(companyId),
    ]);
    
    return { records, totalCount };
  } catch (error: any) {
    throw handleAsHttpException(error);
  }
};