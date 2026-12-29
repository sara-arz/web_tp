import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

export default function QtyStepper({ value, onInc, onDec, small }) {
  const size = small ? 30 : 38;
  return (
    <View style={[s.wrap, { borderRadius: size / 2 + 4 }]}>
      <Pressable style={[s.btn, { width: size, height: size }]} onPress={onDec} hitSlop={6}>
        <Ionicons name="remove" size={small ? 16 : 18} color={colors.navy} />
      </Pressable>
      <Text style={[s.value, small && { fontSize: 14, minWidth: 24 }]}>{value}</Text>
      <Pressable style={[s.btn, { width: size, height: size }]} onPress={onInc} hitSlop={6}>
        <Ionicons name="add" size={small ? 16 : 18} color={colors.navy} />
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", backgroundColor: colors.soft, padding: 2 },
  btn: { alignItems: "center", justifyContent: "center", borderRadius: 20, backgroundColor: colors.surface },
  value: { minWidth: 32, textAlign: "center", fontWeight: "700", fontSize: 16, color: colors.navy },
});
