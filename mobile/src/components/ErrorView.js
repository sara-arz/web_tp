import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

export default function ErrorView({ message, onRetry }) {
  return (
    <View style={s.center}>
      <View style={s.icon}>
        <Ionicons name="cloud-offline-outline" size={36} color={colors.danger} />
      </View>
      <Text style={s.title}>Something went wrong</Text>
      <Text style={s.msg}>{message}</Text>
      {onRetry && (
        <Pressable style={s.btn} onPress={onRetry}>
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={s.btnText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 28, backgroundColor: colors.bg },
  icon: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.dangerBg, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  title: { fontSize: 18, fontWeight: "800", color: colors.navy, marginBottom: 6 },
  msg: { color: colors.muted, textAlign: "center", marginBottom: 20, lineHeight: 20 },
  btn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: colors.blue, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 14 },
  btnText: { color: "#fff", fontWeight: "700" },
});
