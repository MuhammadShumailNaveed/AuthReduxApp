import {login} from '../api/authApi';
import {
  LoginRequest,
  LoginResponse,
} from '../types/auth';

export const loginUser = async (
  data: LoginRequest,
): Promise<LoginResponse> => {
  return await login(data);
};