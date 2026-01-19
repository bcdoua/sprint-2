import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { THEME } from "../../styles/theme";
import { FormInput } from "../../components/FormInput";
import { DatePicker } from "../../components/DatePicker";
import { api } from "../../services/api";

// Mapping des catégories (nom -> id)
const CATEGORIES: { [key: string]: number } = {
  "alimentation": 1,
  "transport": 2,
  "loisirs": 3,
  "santé": 4,
  "logement": 5,
  "autres": 6,
};

export default function AddTransactionScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    montant: "",
    categorie: "",
    date: "",
    description: "",
  });
  const [userId, setUserId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = React.useRef<ScrollView>(null);

  // Récupérer l'user_id du token
  useEffect(() => {
    const getUserId = async () => {
      try {
        console.log('🔍 Tentative de récupération du token...');
        const token = await AsyncStorage.getItem('authToken');
        console.log('📦 Token récupéré:', token ? '✅ Présent' : '❌ Absent');
        
        if (token) {
          console.log('🔐 Token complet:', token);
          const decoded: any = jwtDecode(token);
          console.log('🔓 Token décodé:', decoded);
          
          if (decoded.id) {
            setUserId(decoded.id);
            console.log('👤 User ID défini:', decoded.id);
          } else {
            console.error('❌ Pas de champ "id" dans le token');
            console.error('📋 Contenu du token:', Object.keys(decoded));
          }
        } else {
          console.error('❌ Aucun token trouvé dans AsyncStorage');
        }
      } catch (error) {
        console.error('❌ Erreur lors du décodage du token:', error);
        console.error('📌 Stack:', error);
      }
    };
    getUserId();
  }, []);

  const handleDescriptionFocus = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleChange = (field: string, value: string) => {
    console.log(`✏️ Changement du champ "${field}":`, `"${value}"`);
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      console.log('📝 State mis à jour:', newData);
      return newData;
    });
  };

  const handleSubmit = async () => {
    // Validation avec logs pour debug
    const trimmedData = {
      montant: formData.montant.trim(),
      categorie: formData.categorie.trim(),
      date: formData.date.trim(),
      description: formData.description.trim(),
    };

    console.log('📋 Données du formulaire (avant trim):', {
      montant: `"${formData.montant}"`,
      categorie: `"${formData.categorie}"`,
      date: `"${formData.date}"`,
      description: `"${formData.description}"`,
    });

    console.log('📋 Données du formulaire (après trim):', {
      montant: `"${trimmedData.montant}"`,
      categorie: `"${trimmedData.categorie}"`,
      date: `"${trimmedData.date}"`,
      description: `"${trimmedData.description}"`,
    });

    if (!trimmedData.montant || !trimmedData.categorie || !trimmedData.date || !trimmedData.description) {
      const missingFields = [];
      if (!trimmedData.montant) missingFields.push('Montant');
      if (!trimmedData.categorie) missingFields.push('Catégorie');
      if (!trimmedData.date) missingFields.push('Date');
      if (!trimmedData.description) missingFields.push('Description');
      
      Alert.alert("Erreur", `Champs obligatoires manquants: ${missingFields.join(', ')}`);
      return;
    }

    setLoading(true);
    try {
      if (!userId) {
        console.error('❌ UserID manquant - Debug:');
        console.error('- userId state:', userId);
        Alert.alert(
          "Erreur",
          "Impossible de récupérer votre ID utilisateur. Veuillez vous reconnecter.",
          [
            { text: "OK", onPress: () => navigation.goBack() }
          ]
        );
        return;
      }

      const payload = {
        user_id: userId,
        category_id: CATEGORIES[trimmedData.categorie.toLowerCase()] || 6, // Défaut à "autres" si non trouvée
        type: "expense", // ou "income" selon le contexte
        amount: parseFloat(trimmedData.montant),
        date: trimmedData.date,
        description: trimmedData.description,
      };

      console.log('📤 Payload JSON:', JSON.stringify(payload, null, 2));
      console.log('📤 Catégorie convertie:', {
        original: trimmedData.categorie,
        categoryId: payload.category_id,
        availableCategories: Object.keys(CATEGORIES),
      });
      console.log('📤 Types:', {
        user_id: typeof payload.user_id,
        category_id: typeof payload.category_id,
        type: typeof payload.type,
        amount: typeof payload.amount,
        date: typeof payload.date,
        description: typeof payload.description,
      });

      const response = await api.post("/transactions", payload);

      console.log('✅ Réponse du serveur:', response.data);
      Alert.alert("Succès", "Transaction ajoutée avec succès");
      setFormData({ montant: "", categorie: "", date: "", description: "" });
      navigation.goBack();
    } catch (error: any) {
      console.error('❌ Erreur complète:', error);
      console.error('📋 Détails de l\'erreur:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        headers: error.config?.headers,
      });
      Alert.alert(
        "Erreur",
        error.response?.data?.message || error.response?.data?.error || "Erreur lors de l'ajout de la transaction"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <LinearGradient
        colors={[THEME.COLORS.pinkLight, THEME.COLORS.pinkLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.container}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={THEME.COLORS.pinkMedium} />
        </TouchableOpacity>

        <ScrollView 
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Ajouter transaction</Text>

          <View style={styles.whiteCard}>
            <View style={styles.formContainer}>
              <FormInput
                label="Montant"
                value={formData.montant}
                onChangeText={(value) => handleChange("montant", value)}
                placeholder="Entrez le montant"
                keyboardType="numeric"
              />
              <FormInput
                label="Catégorie"
                value={formData.categorie}
                onChangeText={(value) => handleChange("categorie", value)}
                placeholder="Entrez la catégorie"
              />
              <DatePicker
                label="Date"
                value={formData.date}
                onChange={(value) => handleChange("date", value)}
              />
              <FormInput
                label="Description"
                value={formData.description}
                onChangeText={(value) => handleChange("description", value)}
                placeholder="Entrez la description"
                onFocus={handleDescriptionFocus}
              />

              <TouchableOpacity 
                style={[styles.button, loading && styles.buttonDisabled]} 
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={THEME.COLORS.white} />
                ) : (
                  <Text style={styles.buttonText}>Enregistrer</Text>
                )}
              </TouchableOpacity>

              {/* Debug: Afficher l'état du formulaire */}
              <View style={styles.debugContainer}>
                <Text style={styles.debugTitle}>🐛 État du formulaire (DEBUG):</Text>
                <Text style={styles.debugText}>Montant: "{formData.montant}" {formData.montant ? '✅' : '❌'}</Text>
                <Text style={styles.debugText}>Catégorie: "{formData.categorie}" {formData.categorie ? '✅' : '❌'}</Text>
                <Text style={styles.debugText}>Date: "{formData.date}" {formData.date ? '✅' : '❌'}</Text>
                <Text style={styles.debugText}>Description: "{formData.description}" {formData.description ? '✅' : '❌'}</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    justifyContent: 'center',
  },
  backButton: {
    position: "absolute",
    top: 30,
    left: 20,
    padding: 8,
    zIndex: 10,
  },
  title: {
    fontFamily: THEME.FONT.bold,
    fontSize: 26,
    color: THEME.COLORS.pinkDark,
    textAlign: 'center',
    marginBottom: 28,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  whiteCard: {
    backgroundColor: THEME.COLORS.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  formContainer: {
    gap: 16,
  },
  button: {
    backgroundColor: THEME.COLORS.pinkMedium,
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#F76D90",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: THEME.COLORS.white,
    textAlign: "center",
    fontFamily: THEME.FONT.bold,
    fontSize: 16,
  },
  debugContainer: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#FFF3CD",
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#FFC107",
  },
  debugTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#856404",
    marginBottom: 8,
  },
  debugText: {
    fontSize: 11,
    color: "#856404",
    marginBottom: 4,
    fontFamily: "monospace",
  },
});
