import { Router } from 'express';
import AuthController from './controllers/authController';
import RolesController from './controllers/roleController';
import UserController from './controllers/userController';
import {
  LoginDTO,
} from './dto/authDto';
import { PaginationDTO } from './dto/commonDto';
import {
  CreateUserDTO,
} from './dto/userDto';
import { validateAuthToken } from './middlewares/auth';
import {
  validateBodyDTO,
  validateQueryDTO
} from './middlewares/validators/validateDTO';
import { validateUserAuthRole } from './middlewares/userAuthRole';

const routes = Router();
routes.post(
  '/users',
  validateAuthToken,
  validateUserAuthRole('CA'),
  validateBodyDTO(CreateUserDTO),
  UserController.create
);

routes.post(
  '/login',
  validateBodyDTO(LoginDTO),
  AuthController.login
);

routes.get('/me', validateAuthToken, UserController.getProfile);
routes.get('/roles', validateAuthToken, RolesController.getRoles);

routes.get(
  '/users',
  validateAuthToken,
  validateQueryDTO(PaginationDTO),
  UserController.findAll
);
export default routes;
