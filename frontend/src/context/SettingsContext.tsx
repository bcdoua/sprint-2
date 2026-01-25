import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Language = "fr" | "en";
export type Currency = "DT" | "$" | "€";

interface SettingsContextType {
  language: Language;
  currency: Currency;
  setLanguage: (lang: Language) => void;
  setCurrency: (curr: Currency) => void;
}

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: any) => {
  const [language, setLanguageState] = useState<Language>("fr");
  const [currency, setCurrencyState] = useState<Currency>("DT");
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger les paramètres depuis AsyncStorage au démarrage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedLanguage = (await AsyncStorage.getItem("appLanguage")) as Language;
        const savedCurrency = (await AsyncStorage.getItem("appCurrency")) as Currency;

        if (savedLanguage) setLanguageState(savedLanguage);
        if (savedCurrency) setCurrencyState(savedCurrency);
      } catch (error) {
        console.error("Erreur lors du chargement des paramètres:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // Sauvegarder la langue
  const setLanguage = async (lang: Language) => {
    try {
      setLanguageState(lang);
      await AsyncStorage.setItem("appLanguage", lang);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde de la langue:", error);
    }
  };

  // Sauvegarder la devise
  const setCurrency = async (curr: Currency) => {
    try {
      setCurrencyState(curr);
      await AsyncStorage.setItem("appCurrency", curr);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde de la devise:", error);
    }
  };

  if (!isLoaded) {
    return null; // Ou un écran de chargement si vous le souhaitez
  }

  return (
    <SettingsContext.Provider value={{ language, currency, setLanguage, setCurrency }}>
      {children}
    </SettingsContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useSettings = () => {
  const context = React.useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings doit être utilisé avec SettingsProvider");
  }
  return context;
};
