import { useMutation } from '@tanstack/react-query';
import { api } from '../services/api';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  message: string;
}

export const useRegisterMutation = () => {
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: async (payload: RegisterPayload) => {
      console.log('📝 Données d\'inscription envoyées:', { name: payload.name, email: payload.email, password: '***' });
      const response = await api.post('/auth/register', payload);
      console.log('✅ Réponse du serveur:', response.data);
      return response.data;
    },
    onError: (error: any) => {
      console.error('❌ Erreur d\'inscription:', error.response?.data?.message || error.message);
    },
  });
};
