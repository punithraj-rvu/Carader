import { Stack } from "expo-router";
import { useState } from "react";
import SplashAnimation from "../components/SplashAnimation";

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  if (!isReady) {
    return <SplashAnimation onFinish={() => setIsReady(true)} />;
  }

  return <Stack />;
}