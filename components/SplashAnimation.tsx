import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import PremiumLogo from "./PremiumLogo";

export default function SplashAnimation({ onFinish }) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.sequence([
      // Fade + Zoom in
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]),

      // Slight delay
      Animated.delay(500),

      // Move up (like Uber)
      Animated.timing(translateY, {
        toValue: -100,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinish(); // go to main app
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          transform: [{ scale }, { translateY }],
          opacity,
        }}
      >
        <PremiumLogo />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // premium black
    justifyContent: "center",
    alignItems: "center",
  },
});
