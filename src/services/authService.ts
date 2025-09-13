import type { StringValue } from 'ms';
import config from '../config/config';
import { HttpException } from '../exceptions/httpException';
import { HttpStatus } from '../helpers/common';
import { handleAsHttpException } from '../helpers/handleException';
import { comparePassword } from '../utils/hashing';
import * as userRepository from '../repositories/userRepository';
import { signJwt } from '../utils/jwt';
import { LoginDTO } from '../dto/authDto';
import { AuthResponse } from '../dto/authResponseDto';
import { email } from 'helpers/regex';

export const login = async (
  loginDTO: LoginDTO
): Promise<AuthResponse> => {
  try {
    const user = await userRepository.findUserByEmail(loginDTO.email!, { includePassword: true , withDeleted: true });
    if (!user) throw new HttpException('USER_NOT_AVAILABLE', HttpStatus.BAD_REQUEST);

    const isCorrectPassword = await comparePassword(
      loginDTO.password!,
      user.password!
    );

    if (!isCorrectPassword) {
      throw new HttpException('INVALID_CREDENTIALS', HttpStatus.BAD_REQUEST);
    }

    const accessToken = await signJwt(
      { userId: user.id, companyId: user.companyId!, roleId: user.roleId! },
      config.JWT_ACCESS_TOKEN_SECRET as string,
      config.JWT_ACCESS_TOKEN_EXPIRES_IN as StringValue
    );
    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
      companyName: user.company?.name,
      roleName: user.role?.name,
      accessToken
    };
    return payload
  } catch (error: any) {
    throw handleAsHttpException(error);
  }
};
