import { useState } from "react";
import { useChangePasswordMutation } from "./useChangePasswordMutation";

export const useChangePasswordForm = ({ navigation }: any) => {
  // État du formulaire
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const mutation = useChangePasswordMutation();

  // Valider et soumettre
  const handleSubmit = async () => {
    setError("");

    // Vérifications simples
    if (!password.trim() || !confirmPassword.trim()) {
      setError("Les deux champs sont obligatoires");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    // Envoyer au serveur
    mutation.mutate(
      { newPassword: password, confirmPassword },
      {
        onSuccess: () => {
          setPassword("");
          setConfirmPassword("");
          // Retour au profil après 1.5 secondes
          setTimeout(() => navigation.goBack(), 1500);
        },
        onError: (err: any) => {
          setError(err.response?.data?.message || "Une erreur s'est produite");
        },
      }
    );
  };

  return {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    loading: mutation.isPending,
    handleSubmit,
  };
};
