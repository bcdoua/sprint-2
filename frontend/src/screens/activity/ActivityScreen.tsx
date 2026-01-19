import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { THEME } from "../../styles/theme";
import TypeSwitch from "../../components/activity/TypeSwitch";
import TransactionItem from "../../components/activity/TransactionItem";

export default function ActivityScreen({ navigation }: any) {
  const [type, setType] = useState<"expense" | "income">("expense");

  const transactions = [
    { id: "1", title: "Café", amount: 15, date: "15 Jan", type: "expense" },
    { id: "2", title: "Salaire", amount: 1200, date: "01 Jan", type: "income" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activités</Text>

      <TypeSwitch selected={type} onChange={setType} />

      <FlatList
        data={transactions.filter(t => t.type === type)}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TransactionItem title={item.title} amount={item.amount} date={item.date} type={item.type as "expense" | "income"} />}
        contentContainerStyle={{ marginTop: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.COLORS.white,
    padding: 20,
  },
  title: {
    fontFamily: THEME.FONT.bold,
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
    marginTop: 50,
  },
  fab: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    backgroundColor: THEME.COLORS.pinkMedium,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fabText: {
    color: THEME.COLORS.white,
    fontSize: 32,
  },
});
