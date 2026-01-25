# Guide : Langue et Devise dans Spendio

## 📝 Description

J'ai ajouté une fonctionnalité simple pour permettre aux utilisateurs de choisir leur langue préférée (Français ou Anglais) et leur devise (Dinar, Dollar, Euro) dans la page profil.

## 🎯 Fonctionnalités

1. **Sélection de Langue** 🌍
   - Français (fr)
   - English (en)
   - Sauvegarde automatique dans AsyncStorage

2. **Sélection de Devise** 💵
   - Dinar Tunisien (DT)
   - Dollar Américain ($)
   - Euro (€)
   - Sauvegarde automatique dans AsyncStorage

## 📁 Fichiers Créés/Modifiés

### 1. **SettingsContext.tsx** (Nouveau)
   - Contexte React pour gérer la langue et la devise
   - Sauvegarde et chargement automatique via AsyncStorage
   - Hook `useSettings()` pour accéder aux paramètres

### 2. **LanguageCurrencyPicker.tsx** (Nouveau)
   - Composants modals pour sélectionner langue et devise
   - `LanguagePicker` - Pour choisir la langue
   - `CurrencyPicker` - Pour choisir la devise
   - Design adapté au mode sombre/clair

### 3. **ProfileScreen.tsx** (Modifié)
   - Intégration des sélecteurs de langue et devise
   - Affichage dynamique de la langue/devise sélectionnée
   - Boutons interactifs pour ouvrir les pickers

### 4. **App.tsx** (Modifié)
   - Ajout du SettingsProvider au-dessus de l'application
   - Permet à tous les composants d'accéder aux paramètres

## 🚀 Comment Utiliser

### Dans un composant (exemple) :

```tsx
import { useSettings } from "../../context/SettingsContext";

export default function MyComponent() {
  const { language, currency, setLanguage, setCurrency } = useSettings();

  // language: "fr" | "en"
  // currency: "DT" | "$" | "€"

  return (
    <View>
      <Text>Langue actuelle: {language}</Text>
      <Text>Devise actuelle: {currency}</Text>
      
      <TouchableOpacity onPress={() => setLanguage("en")}>
        <Text>Changer la langue en Anglais</Text>
      </TouchableOpacity>
    </View>
  );
}
```

## 💾 Stockage

Les paramètres sont sauvegardés dans AsyncStorage :
- Clé pour la langue: `appLanguage`
- Clé pour la devise: `appCurrency`

Cela signifie que les choix de l'utilisateur persisteront même après fermeture/réouverture de l'app.

## 🎨 Architecture Simple (Pour Débutants)

### Flux de données :

```
SettingsProvider (App.tsx)
        ↓
   useSettings hook
        ↓
   ProfileScreen
        ↓
   LanguagePicker / CurrencyPicker
        ↓
   Sauvegarde AsyncStorage
```

- Le **SettingsProvider** enveloppe l'app et gère l'état global
- Le **useSettings hook** permet à n'importe quel composant d'accéder aux paramètres
- Les **Pickers** sont des modals simples pour choisir les options
- **AsyncStorage** sauvegarde les choix localement

## ✨ Prochaines Étapes (Optionnel)

Vous pouvez utiliser la langue et devise pour :
- Traduire l'interface
- Formater les montants d'argent
- Afficher les dates dans la bonne langue
- Etc.

## 📋 Points Importants

1. **SettingsProvider** doit envelopper toute l'app (déjà fait dans App.tsx)
2. Les paramètres se chargent au démarrage de l'app
3. Les modifications sont sauvegardées automatiquement
4. Le design s'adapte au mode sombre/clair
5. Code simple et facile à étendre

Voilà! L'utilisateur peut maintenant choisir sa langue et sa devise directement dans la page profil! 🎉
