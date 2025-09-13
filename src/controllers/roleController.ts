import { Request, Response } from 'express';
import { translate } from '../helpers/multilingual';

import * as commonMethod from '../helpers/common';
import { getRoles } from '../services/roleService';

const {
  response: {
    statuses: { success: successStatus, error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethod;

const RolesController = {
  getRoles: async (req: Request, res: Response): Promise<Response> => {
    const translateObj = translate(req.headers.lang);
    try {
      const roles = await getRoles();

      return createResponse(
        res,
        successStatus,
        roles,
        translateObj.__('ROLES_FETCHED'),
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

export default RolesController;
