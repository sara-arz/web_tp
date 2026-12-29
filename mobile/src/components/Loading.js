import React from "react";
import { ActivityIndicator, Text, View, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function Loading({ text = "Loading..." }) {
  return (
    <View style={s.center}>
      <ActivityIndicator size="large" color={colors.blue} />
      <Text style={s.text}>{text}</Text>
    </View>
  );
}
const s = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: colors.bg },
  text: { marginTop: 12, color: colors.muted, fontWeight: "500" },
});
