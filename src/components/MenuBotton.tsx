import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MenuButton(props: {
  title: string;
  subtitle?: string;
  onPress: () => void;
}) {
  const { title, subtitle, onPress } = props;

  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.85}>
      <View style={{ gap: 4 }}>
        <Text style={styles.title}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  title: { fontWeight: "900", fontSize: 16, color: "#111827" },
  subtitle: { color: "#374151", fontWeight: "700" },
});
