import { Request, Response } from "express";
import { registerUser, loginUser, changePassword, updateUserProfile } from "../services/authService";

// Inscription
export const register = async (req: Request, res: Response) => {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Connexion
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json({ message: "Connexion réussie", ...result });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Changer le mot de passe
export const changeUserPassword = async (req: Request, res: Response) => {
  try {
    // L'ID de l'utilisateur vient du token JWT
    const userId = (req as any).user.id;
    const { newPassword, confirmPassword } = req.body;

    // Appeler la fonction du service
    const result = await changePassword(userId, newPassword, confirmPassword);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Mettre à jour le profil
export const updateProfile = async (req: Request, res: Response) => {
  try {
    // L'ID de l'utilisateur vient du token JWT
    const userId = (req as any).user.id;
    const { name, email } = req.body;

    // Appeler la fonction du service
    const result = await updateUserProfile(userId, name, email);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
