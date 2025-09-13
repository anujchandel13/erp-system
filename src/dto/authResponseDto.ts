import { IUser } from "./userResponseDto";

export interface AuthResponse extends IUser{
  accessToken: string;
}