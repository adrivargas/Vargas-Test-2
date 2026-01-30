import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function PrimaryButton(props: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { title, onPress, disabled } = props;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!!disabled}
      style={[styles.btn, disabled && styles.btnDisabled]}
      activeOpacity={0.85}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#111827",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnDisabled: { opacity: 0.5 },
  text: { color: "white", fontWeight: "900" },
});
