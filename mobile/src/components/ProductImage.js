import React, { useState } from "react";
import { Image, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

export default function ProductImage({ uri, style, iconSize = 40 }) {
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View style={[style, { alignItems: "center", justifyContent: "center", backgroundColor: colors.soft }]}>
        <Ionicons name="laptop-outline" size={iconSize} color={colors.muted} />
      </View>
    );
  }
  return <Image source={{ uri }} style={style} resizeMode="contain" onError={() => setFailed(true)} />;
}
