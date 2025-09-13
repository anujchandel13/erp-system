import { NextFunction, Request, Response } from 'express';
import { HttpException } from '../exceptions/httpException';
import * as commonMethods from '../helpers/common';
import { translate } from '../helpers/multilingual';

const {
  response: {
    statuses: { error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethods;

export const validateUserAuthRole = (roleName: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const translateObj = translate(req.headers.lang);
    try {
      const user = req.user;
      
      if (!user) {
        throw new HttpException(
          translateObj.__('UNAUTHORIZED_ACCESS'),
          HttpStatus.UNAUTHORIZED
        );
      }
     if (req.user.roleName !== roleName) {
        throw new HttpException(
          translateObj.__('LACK_OF_ACCESS'),
          HttpStatus.FORBIDDEN
        );
      }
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
};
