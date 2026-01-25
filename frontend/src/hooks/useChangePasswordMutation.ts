import { useMutation } from '@tanstack/react-query';
import { api } from '../services/api';

interface ChangePasswordPayload {
  newPassword: string;
  confirmPassword: string;
}

interface ChangePasswordResponse {
  message: string;
}

export const useChangePasswordMutation = () => {
  return useMutation<ChangePasswordResponse, Error, ChangePasswordPayload>({
    mutationFn: async (payload: ChangePasswordPayload) => {
      console.log('📝 Données de changement envoyées');
      const response = await api.post('/auth/change-password', payload);
      console.log('✅ Mot de passe modifié avec succès');
      return response.data;
    },
    onError: (error: any) => {
      console.error('❌ Erreur du changement:', error.response?.data?.message || error.message);
    },
  });
};
