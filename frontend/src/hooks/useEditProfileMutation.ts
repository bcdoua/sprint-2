import { useMutation } from '@tanstack/react-query';
import { api } from '../services/api';

interface EditProfilePayload {
  name?: string;
  email?: string;
}

interface EditProfileResponse {
  message: string;
}

export const useEditProfileMutation = () => {
  return useMutation<EditProfileResponse, Error, EditProfilePayload>({
    mutationFn: async (payload: EditProfilePayload) => {
      console.log('📝 Données du profil envoyées:', payload);
      const response = await api.put('/auth/profile', payload);
      console.log('✅ Profil mis à jour avec succès');
      return response.data;
    },
    onError: (error: any) => {
      console.error('❌ Erreur lors de la mise à jour:', error.response?.data?.message || error.message);
    },
  });
};
