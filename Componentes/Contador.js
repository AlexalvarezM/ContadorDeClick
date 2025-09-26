import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Contador({ count }) {
  return (
    <View>
      <Text style={styles.numero}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  numero: {
    fontSize: 40,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});