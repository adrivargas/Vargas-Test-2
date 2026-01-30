import MenuButton from "@/src/components/MenuBotton";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RentCar Express</Text>
      <Text style={styles.subtitle}>Cálculos y catálogo rápido</Text>

      <View style={{ gap: 12, marginTop: 16 }}>
        <MenuButton
          title="Catálogo de vehículos (API + fotos)"
          subtitle="Lista desde Picsum"
          onPress={() => router.push("/catalogo")}
        />

        <MenuButton
          title="Costo por días"
          subtitle="Tarifa × días + seguro opcional"
          onPress={() => router.push("/costo_dias")}
        />

        <MenuButton
          title="Costo total"
          subtitle="Costo días + km - descuento"
          onPress={() => router.push("/costo_total_alquiler")}
        />
      </View>

      <Text style={styles.note}>Tip: Ingresa valores y presiona “Calcular”.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F3F4F6" },
  title: { fontSize: 26, fontWeight: "900", color: "#111827" },
  subtitle: { marginTop: 6, color: "#4B5563", fontWeight: "700" },
  note: { marginTop: 18, color: "#111827", fontWeight: "800", opacity: 0.7 },
});
