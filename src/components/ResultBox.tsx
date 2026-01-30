import React from "react";
import { StyleSheet, Text, View } from "react-native";

export function ResultLine(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function ResultBox(props: { title?: string; children: React.ReactNode }) {
  const { title, children } = props;

  return (
    <View style={styles.box}>
      {!!title && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    marginTop: 12,
    gap: 8,
  },
  title: { fontWeight: "900", color: "#111827", marginBottom: 2 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  label: { color: "#374151", fontWeight: "800" },
  value: { color: "#111827", fontWeight: "900" },
});
