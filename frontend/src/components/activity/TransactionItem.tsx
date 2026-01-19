import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../../styles/theme";

type Props = {
  title: string;
  amount: number;
  date: string;
  type: "expense" | "income";
};

export default function TransactionItem({ title, amount, date, type }: Props) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      <Text
        style={[
          styles.amount,
          { color: type === "expense" ? "#E53935" : "#4CAF50" },
        ]}
      >
        {type === "expense" ? "-" : "+"} {amount} TND
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.COLORS.white,
    padding: 16,
    borderRadius: THEME.RADIUS.md,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    ...THEME.SHADOW,
  },
  title: {
    fontFamily: THEME.FONT.bold,
    color: THEME.COLORS.black,
  },
  date: {
    fontSize: 12,
    color: THEME.COLORS.grayMedium,
  },
  amount: {
    fontFamily: THEME.FONT.bold,
  },
});
