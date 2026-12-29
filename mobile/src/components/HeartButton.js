import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWishlist } from "../context/WishlistContext";
import { colors } from "../theme";

export default function HeartButton({ productId, size = 38, style }) {
  const { has, toggle } = useWishlist();
  const active = has(productId);

  return (
    <Pressable
      onPress={() => toggle(productId)}
      hitSlop={8}
      style={[
        s.btn,
        { width: size, height: size, borderRadius: size * 0.36 },
        active && s.active,
        style,
      ]}
    >
      <Ionicons
        name={active ? "heart" : "heart-outline"}
        size={size * 0.55}
        color={active ? "#ef4444" : colors.navy}
      />
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: {
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
  },
  active: { backgroundColor: "#fee2e2" },
});
