import { Stack } from "expo-router";
import React from "react";

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="task" />
      <Stack.Screen name="testaudio" />
      <Stack.Screen name="playback" />
    </Stack>
  );
}
