import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const api = axios.create({
  baseURL: "http://192.168.1.11:5000/api", // IP de ton PC
  timeout: 10000, // Augmenté de 5s à 10s
});

// Interceptor pour ajouter le token JWT à chaque requête
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('🔑 Token ajouté au header Authorization');
      }
    } catch (error) {
      console.error('❌ Erreur lors de la récupération du token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor pour gérer les erreurs (token expiré, etc.)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response?.status === 401) {
      console.warn('⚠️ Token expiré ou invalide');
      await AsyncStorage.removeItem('authToken');
      // Vous pouvez ajouter une redirection vers l'écran de connexion ici
    }
    
    // Better error logging for network issues
    if (error.message === 'Network Error') {
      console.error('🌐 Erreur réseau:', error.message, '- Vérifiez votre connexion et l\'adresse IP du serveur');
    } else if (error.code === 'ECONNABORTED') {
      console.error('⏱️ Timeout:', error.message, '- Le serveur backend n\'est peut-être pas actif');
    }
    
    return Promise.reject(error);
  }
);
