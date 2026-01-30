import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import type { PicsumItem } from "../types/catalogo";

export default function VehicleCard(props: { item: PicsumItem }) {
  const { item } = props;

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.download_url }} style={styles.img} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {item.author}
        </Text>
        <Text style={styles.meta}>ID: {item.id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    backgroundColor: "white",
    alignItems: "center",
  },
  img: {
    width: 78,
    height: 78,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
  },
  title: { fontWeight: "900", fontSize: 16, color: "#111827" },
  meta: { marginTop: 2, color: "#6B7280", fontWeight: "700" },
});
