import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors, shadow } from "../theme";

export default function CartButton() {
  const navigation = useNavigation();

  return (
    <Pressable
      style={s.btn}
      onPress={() => navigation.navigate("Cart")}
      hitSlop={8}
    >
      <Ionicons name="bag-handle-outline" size={22} color={colors.navy} />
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
