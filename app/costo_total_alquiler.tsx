import React from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";

import PrimaryButton from "../src/components/PrimaryButton";
import ResultBox, { ResultLine } from "../src/components/ResultBox";

export default function CostTotalScreen() {
  const [costDays, setCostDays] = React.useState("100");
  const [km, setKm] = React.useState("0");
  const [frequent, setFrequent] = React.useState(false);

  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const costDaysN = Number(costDays || 0);
  const kmN = Number(km || 0);

  const result = React.useMemo(() => {
    if (!submitted) return null;

    const kmCost = kmN * 0.25;
    const subtotal = costDaysN + kmCost;
    const discount = frequent ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    return { kmCost, subtotal, discount, total };
  }, [submitted, costDaysN, kmN, frequent]);

  const onCalc = () => {
    setSubmitted(true);

    if (!Number.isFinite(costDaysN) || costDaysN < 0) {
      setError("Costo por días debe ser ≥ 0");
      return;
    }
    if (!Number.isFinite(kmN) || kmN < 0) {
      setError("Kilómetros debe ser ≥ 0");
      return;
    }

    setError(null);
  };

  const money = (n: number) => n.toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Costo total</Text>
      <Text style={styles.subtitle}>Subtotal = costoDías + (km × $0.25)</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Costo por días (monto)</Text>
        <TextInput
          value={costDays}
          onChangeText={setCostDays}
          keyboardType="numeric"
          style={styles.input}
          placeholder="Ej: 150"
        />

        <Text style={styles.label}>Kilómetros recorridos</Text>
        <TextInput
          value={km}
          onChangeText={setKm}
          keyboardType="numeric"
          style={styles.input}
          placeholder="Ej: 80"
        />

        <View style={styles.row}>
          <Text style={styles.switchLabel}>Cliente frecuente (-10%)</Text>
          <Switch value={frequent} onValueChange={setFrequent} />
        </View>

        <PrimaryButton title="Calcular total" onPress={onCalc} />
        {!!error && <Text style={styles.error}>{error}</Text>}
      </View>

      {result && !error && (
        <ResultBox title="Resultado">
          <ResultLine label="Km cost" value={`$${money(result.kmCost)}`} />
          <ResultLine label="Subtotal" value={`$${money(result.subtotal)}`} />
          <ResultLine label="Descuento" value={`-$${money(result.discount)}`} />
          <ResultLine label="Total final" value={`$${money(result.total)}`} />
        </ResultBox>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F3F4F6" },
  title: { fontSize: 20, fontWeight: "900", color: "#111827" },
  subtitle: { marginTop: 4, color: "#4B5563", fontWeight: "700" },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    marginTop: 12,
    gap: 10,
  },
  label: { color: "#6B7280", fontWeight: "900" },
  input: {
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  switchLabel: { color: "#111827", fontWeight: "800" },
  error: { color: "#B91C1C", fontWeight: "900" },
});
