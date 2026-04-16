import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PremiumLogo() {
  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.carIcon}>🚗</Text>
      </View>
      <Text style={styles.text}>CABRADER</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  logoBox: {
    width: 80,
    height: 80,
    backgroundColor: "#000",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  carIcon: {
    fontSize: 48,
  },
  text: {
    marginTop: 10,
    fontSize: 22,
    fontWeight: "600",
    color: "#fff",
    letterSpacing: 1,
  },
});
