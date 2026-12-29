import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors, shadow } from "../theme";

export default function WishlistButton() {
  const navigation = useNavigation();

  return (
    <Pressable
      style={s.btn}
      onPress={() => navigation.navigate("Wishlist")}
      hitSlop={8}
    >
      <Ionicons name="heart-outline" size={22} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
});
