import React from "react";
import { View, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from "react-native";
import { COLORS } from "../../styles/colors";
import { CustomAlert } from "../../components/CustomAlert";
import { AuthButton } from "../../components/AuthButton";
import { FormInput } from "../../components/FormInput";
import { FormLink } from "../../components/FormLink";
import { AnimatedLogo } from "../../components/AnimatedLogo";
import { AnimatedTagline } from "../../components/AnimatedTagline";
import { useLoginForm } from "../../hooks/useLoginForm";

export default function LoginScreen({ navigation, setIsLoggedIn }: any) {
  const { alert, errors, formData, handleChange, handleLogin, loading, setAlert } = useLoginForm({ navigation, setIsLoggedIn });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <CustomAlert
        type={alert.type}
        title={alert.title}
        message={alert.message}
        visible={alert.visible}
        onClose={() => setAlert({ ...alert, visible: false })}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <View style={styles.logoContainer}>
          <AnimatedLogo />
        </View>

        <View style={styles.taglineContainer}>
          <AnimatedTagline text="Spend smart, rise high 📈" />
        </View>

        <View style={styles.formContainer}>
          <FormInput
            label="Email"
            value={formData.email}
            onChangeText={(value) => handleChange("email", value)}
            placeholder="Email"
            error={errors.email}
            keyboardType="email-address"
          />
          <FormInput
            label="Mot de passe"
            value={formData.password}
            onChangeText={(value) => handleChange("password", value)}
            placeholder="Mot de passe"
            error={errors.password}
            secureTextEntry
          />
          <AuthButton
            title="Se connecter"
            onPress={handleLogin}
            loading={loading}
          />

          <FormLink
            text="Pas encore de compte ?"
            linkText="Créer un compte"
            onPress={() => navigation.navigate("Register")}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.pinkLight,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  logoContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  formContainer: {
    width: "100%",
    maxWidth: 350,
    paddingHorizontal: 20,
  },
  taglineContainer: {
    marginBottom: 30,
    alignItems: "center",
  },
  tagline: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.pinkMedium,
    letterSpacing: 0.8,
    textAlign: "center",
  },
});
