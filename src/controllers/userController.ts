import { Request, Response } from 'express';
import { translate } from '../helpers/multilingual';

import * as commonMethod from '../helpers/common';
import {
  createUser,
  findUsers,
  getProfile,
} from '../services/userService';
import { IListingType } from '../types/common';
import { getPageSizeAndSkipRecord } from '../utils/getPageSizeAndSkip';

const {
  response: {
    statuses: { success: successStatus, error: errorStatus },
    create: createResponse,
  },
  HttpStatus,
} = commonMethod;

const UsersController = {
  getProfile: async (req: Request, res: Response): Promise<Response> => {
    const translateObj = translate(req.headers.lang);
    try {
      const profile = await getProfile(
        req.user.userId,
      );
      return createResponse(
        res,
        successStatus,
        profile,
        translateObj.__('USER_PROFILE_FETCHED'),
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
  create: async (req: Request, res: Response): Promise<Response> => {
    const translateObj = translate(req.headers.lang);
    try {
      const userData = req.body;
      const { userId, companyId } = req.user;
      const user = await createUser(userId, companyId, userData);

      return createResponse(
        res,
        successStatus,
        {...user},
        translateObj.__('USER_CREATED_SUCCESS'),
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
  findAll: async (req: Request, res: Response): Promise<Response> => {
    const translateObj = translate(req.headers.lang);
    
    const query = req.query;
    
    const { page, pageSize, skipRecord } = getPageSizeAndSkipRecord(query);
    const user = req.user;
    
    try {
      const { records, totalCount } = await findUsers(
        user.companyId,
        {
          skip: skipRecord,
          limit: pageSize,
        },
      );
      const responseData: IListingType = {
        records,
        page,
        pageSize,
        totalCount,
      };

      return createResponse(
        res,
        successStatus,
        responseData,
        translateObj.__('USER_FETCH_SUCCESS')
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

export default UsersController;
