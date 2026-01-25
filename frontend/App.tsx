import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DarkModeProvider } from "./src/context/DarkModeContext";
import { SettingsProvider } from "./src/context/SettingsContext";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import AuthNavigator from "./src/navigation/AuthNavigator";
import BottomTabNavigator from "./src/navigation/BottomTabNavigator";
import AddTransactionScreen from "./src/screens/activity/AddTransactionScreen";
import ChangePasswordScreen from "./src/screens/profile/ChangePasswordScreen";
import EditProfileScreen from "./src/screens/profile/EditProfileScreen";
import AboutScreen from "./src/screens/profile/AboutScreen";
import HelpScreen from "./src/screens/profile/HelpScreen";
import ExportDataScreen from "./src/screens/profile/ExportDataScreen";

const Stack = createNativeStackNavigator();

// Créer une instance QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      gcTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

// Composant interne qui utilise le contexte Auth
function RootNavigator() {
  const { isLoggedIn, setIsLoggedIn } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen
          name="Auth"
          options={{ animation: 'none' }}
        >
          {(props) => <AuthNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
        </Stack.Screen>
      ) : (
        <Stack.Screen
          name="Home"
          options={{ animation: 'none' }}
        >
          {(props) => (
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Main" component={BottomTabNavigator} />
              <Stack.Screen name="AddTransaction" component={AddTransactionScreen} />
              <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
              <Stack.Screen name="EditProfile" component={EditProfileScreen} />
              <Stack.Screen name="About" component={AboutScreen} />
              <Stack.Screen name="Help" component={HelpScreen} />
              <Stack.Screen name="ExportData" component={ExportDataScreen} />
            </Stack.Navigator>
          )}
        </Stack.Screen>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <DarkModeProvider>
          <SettingsProvider>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </SettingsProvider>
        </DarkModeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
