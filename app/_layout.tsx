import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerTitleStyle: { fontWeight: "900" } }}>
      <Stack.Screen name="index" options={{ title: "RentCar Express" }} />
      <Stack.Screen name="catalogo" options={{ title: "Catálogo" }} />
      <Stack.Screen name="costo_dias" options={{ title: "Costo por días" }} />
      <Stack.Screen name="costo_total_alquiler" options={{ title: "Costo total" }} />
    </Stack>
  );
}
