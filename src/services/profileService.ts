import {
  getProfile,
  updateProfile,
} from '../api/profileApi';

export const getProfileData = async () => {
  return await getProfile();
};

export const updateProfileData = async (
  body: { firstName: string },
) => {
  return await updateProfile(body);
};