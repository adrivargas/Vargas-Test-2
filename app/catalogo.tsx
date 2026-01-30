import React from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { getCatalog } from "@/src/api/catalogoApi";
import type { PicsumItem } from "@/src/types/catalogo";
import PrimaryButton from "../src/components/PrimaryButton";
import VehicleCard from "../src/components/VehicleCard";

export default function CatalogScreen() {
  const [items, setItems] = React.useState<PicsumItem[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const loadCatalog = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getCatalog({ page: 1, limit: 12 });
      setItems(data);
    } catch (e) {
      setError("No se pudo cargar catálogo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catálogo de vehículos (referencial)</Text>
      <Text style={styles.subtitle}>Fotos demo (Picsum)</Text>

      <View style={{ marginTop: 12 }}>
        <PrimaryButton title="Cargar catálogo" onPress={loadCatalog} disabled={loading} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={styles.muted}>Cargando...</Text>
        </View>
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          style={{ marginTop: 12 }}
          data={items}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ gap: 12, paddingBottom: 12 }}
          renderItem={({ item }) => <VehicleCard item={item} />}
          ListEmptyComponent={
            <Text style={styles.muted}>
              Presiona “Cargar catálogo” para ver imágenes.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F3F4F6" },
  title: { fontSize: 20, fontWeight: "900", color: "#111827" },
  subtitle: { marginTop: 4, color: "#4B5563", fontWeight: "700" },
  center: { paddingVertical: 24, alignItems: "center", gap: 8 },
  muted: { color: "#6B7280", fontWeight: "700", marginTop: 10 },
  error: { color: "#B91C1C", fontWeight: "900", marginTop: 14 },
});
