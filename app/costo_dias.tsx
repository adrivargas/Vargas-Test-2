import { Picker } from "@react-native-picker/picker";
import React from "react";
import { StyleSheet, Switch, Text, TextInput, View } from "react-native";

import PrimaryButton from "../src/components/PrimaryButton";
import ResultBox, { ResultLine } from "../src/components/ResultBox";

type VehicleType = "economico" | "suv" | "camioneta";

const RATE_BY_DAY: Record<VehicleType, number> = {
  economico: 30,
  suv: 50,
  camioneta: 70,
};

export default function CostDaysScreen() {
  const [vehicle, setVehicle] = React.useState<VehicleType>("economico");
  const [days, setDays] = React.useState("1");
  const [insurance, setInsurance] = React.useState(false);

  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const daysN = Number(days || 0);

  const result = React.useMemo(() => {
    if (!submitted) return null;

    const rate = RATE_BY_DAY[vehicle];
    const subtotal = rate * daysN;
    const ins = insurance ? 8 * daysN : 0;
    const total = subtotal + ins;

    return { rate, subtotal, insurance: ins, total };
  }, [submitted, vehicle, daysN, insurance]);

  const onCalc = () => {
    setSubmitted(true);

    if (!Number.isFinite(daysN) || daysN <= 0) {
      setError("Ingresa días > 0");
      return;
    }

    setError(null);
  };

  const money = (n: number) => n.toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Costo por días</Text>
      <Text style={styles.subtitle}>Tarifa × días + seguro opcional</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Tipo de vehículo</Text>
        <View style={styles.pickerWrap}>
          <Picker
            selectedValue={vehicle}
            onValueChange={(v) => setVehicle(v)}
            style={styles.picker}
          >
            <Picker.Item label="Económico ($30/día)" value="economico" />
            <Picker.Item label="SUV ($50/día)" value="suv" />
            <Picker.Item label="Camioneta ($70/día)" value="camioneta" />
          </Picker>
        </View>

        <Text style={styles.label}>Número de días</Text>
        <TextInput
          value={days}
          onChangeText={setDays}
          keyboardType="numeric"
          style={styles.input}
          placeholder="Ej: 3"
        />

        <View style={styles.row}>
          <Text style={styles.switchLabel}>Seguro diario (+$8 por día)</Text>
          <Switch value={insurance} onValueChange={setInsurance} />
        </View>

        <PrimaryButton title="Calcular" onPress={onCalc} />
        {!!error && <Text style={styles.error}>{error}</Text>}
      </View>

      {result && !error && (
        <ResultBox title="Resultado">
          <ResultLine label="Tarifa/día" value={`$${money(result.rate)}`} />
          <ResultLine label="Subtotal" value={`$${money(result.subtotal)}`} />
          <ResultLine label="Seguro" value={`$${money(result.insurance)}`} />
          <ResultLine label="Total" value={`$${money(result.total)}`} />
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
  pickerWrap: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    overflow: "hidden",
  },
  picker: { width: "100%" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  switchLabel: { color: "#111827", fontWeight: "800" },
  error: { color: "#B91C1C", fontWeight: "900" },
});
