import authAxios from './authAxios';

export const getProfile = async () => {
  const response = await authAxios.get('/auth/me');
  return response.data;
};

export const updateProfile = async (body: {
  firstName: string;
}) => {
  const response = await authAxios.put('/users/1', body);
  return response.data;
};