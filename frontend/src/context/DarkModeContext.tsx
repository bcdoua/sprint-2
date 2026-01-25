import React, { createContext, useState } from "react";

// Créer le contexte
export const DarkModeContext = createContext({
  isDarkMode: false,
  toggleDarkMode: () => {},
});

// Provider pour l'app
export const DarkModeProvider = ({ children }: any) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useDarkMode = () => {
  const context = React.useContext(DarkModeContext);
  if (!context) {
    throw new Error("useDarkMode doit être utilisé avec DarkModeProvider");
  }
  return context;
};
