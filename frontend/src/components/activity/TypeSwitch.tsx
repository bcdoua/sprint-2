import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../../styles/theme";

type Props = {
  selected: "expense" | "income";
  onChange: (type: "expense" | "income") => void;
};

export default function TypeSwitch({ selected, onChange }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          selected === "expense" && { backgroundColor: THEME.COLORS.pinkMedium },
        ]}
        onPress={() => onChange("expense")}
      >
        <Text style={styles.text}>Dépenses</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          selected === "income" && { backgroundColor: "#4CAF50" },
        ]}
        onPress={() => onChange("income")}
      >
        <Text style={styles.text}>Revenus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: THEME.COLORS.grayLight,
    borderRadius: THEME.RADIUS.lg,
    padding: 4,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: THEME.RADIUS.lg,
    alignItems: "center",
  },
  text: {
    color: THEME.COLORS.black,
    fontFamily: THEME.FONT.bold,
  },
});
