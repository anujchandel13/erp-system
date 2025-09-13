import { Request, Response } from 'express';
import { translate } from '../helpers/multilingual';

import * as commonMethod from '../helpers/common';
import {
  login
} from '../services/authService';

const {
  response: {
    statuses: { success: successStatus, error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethod;

const AuthController = {
  login: async (req: Request, res: Response): Promise<Response> => {
    const translateObj = translate(req.headers.lang);
    try {
      const authData = req.body;
      
      const loginData = await login(authData);
      return createResponse(
        res,
        successStatus,
        loginData,
        translateObj.__('LOGGED_IN'),
        HttpStatus.OK
      );
    } catch (error: any) {
      return createResponse(
        res,
        errorStatus,
        {},
        translateObj.__(error.message),
        error.code,
        error.errorData
      );
    }
  },
};

export default AuthController;
