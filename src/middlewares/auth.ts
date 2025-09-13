import { NextFunction, Request, Response } from 'express';
import { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../config/config';
import { HttpException } from '../exceptions/httpException';
import * as commonMethods from '../helpers/common';
import { translate } from '../helpers/multilingual';
import * as userRepository from '../repositories/userRepository';
import { verifyJwt } from '../utils/jwt';

const {
  response: {
    statuses: { error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethods;

declare global {
  namespace Express {
    interface Request {
      user: IAuthorization;
    }
  }
}
export interface IAuthorization {
  roleId: number;
  userId: number;
  companyId: number;
  roleName: string;
}


export const validateAuthToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const translateObj = translate(req.headers.lang);
  try {
    const authToken = req.headers['authorization'];

    if (!authToken) {
      throw new HttpException(
        translateObj.__('NO_TOKEN_SUPPLIED'),
        HttpStatus.UNAUTHORIZED
      );
    }

    if (!authToken?.startsWith('Bearer ')) {
      throw new HttpException(
        translateObj.__('INVALID_AUTH_TOKEN'),
        HttpStatus.UNAUTHORIZED
      );
    }

    const token = authToken.slice(7);

    const JwtSecret: Secret = config.JWT_ACCESS_TOKEN_SECRET as string;
    const decodedPayload = (await verifyJwt(token, JwtSecret)) as JwtPayload;
    
    if (!decodedPayload) {
      throw new HttpException(
        translateObj.__('INVALID_AUTH_TOKEN'),
        HttpStatus.UNAUTHORIZED
      );
    }
    
    const userToVerify = await userRepository.findUserById(decodedPayload.userId, { withDeleted: true });
    if (!userToVerify) {
      throw new HttpException(
        translateObj.__('USER_NOT_AVAILABLE'),
        HttpStatus.UNAUTHORIZED
      );
    }
    req.user = {
      userId: decodedPayload.userId,
      companyId: decodedPayload.companyId,
      roleId: decodedPayload.roleId,
      roleName: userToVerify?.role?.name
    } as IAuthorization;
    next();
  } catch (err: any) {
    return createResponse(
      res,
      errorStatus,
      {},
      err.message,
      err.code ?? HttpStatus.UNAUTHORIZED,
      err.errorData
    );
  }
};
