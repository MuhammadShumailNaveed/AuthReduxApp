
import publicAxios from './publicAxios';
import {API_ENDPOINTS} from '../constants/api';
import {
  LoginRequest,
  LoginResponse,
} from '../types/auth';

export const login = async (
  data: LoginRequest,
): Promise<LoginResponse> => {
  const response =
    await publicAxios.post<LoginResponse>(
      API_ENDPOINTS.LOGIN,
      data,
    );

  return response.data;
};