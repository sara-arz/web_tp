import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProductImage from "./ProductImage";
import HeartButton from "./HeartButton";
import { colors, formatPrice, shadow } from "../theme";

export default function ProductCard({ product, onPress, onAdd }) {
  const out = product.stock === 0;
  const low = !out && product.stock <= 5;

  return (
    <Pressable
      style={({ pressed }) => [
        s.card,
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
      onPress={onPress}
    >
      <View style={s.imgWrap}>
        <ProductImage uri={product.image} style={s.img} />
        <View style={s.catPill}>
          <Text style={s.catText} numberOfLines={1}>
            {product.category}
          </Text>
        </View>
        <HeartButton productId={product.id} size={32} style={s.heart} />
        {(out || low) && (
          <View
            style={[
              s.stockPill,
              { backgroundColor: out ? colors.dangerBg : colors.warnBg },
            ]}
          >
            <Text
              style={[
                s.stockText,
                { color: out ? colors.danger : colors.warn },
              ]}
            >
              {out ? "Sold out" : `Only ${product.stock} left`}
            </Text>
          </View>
        )}
      </View>

      <View style={s.body}>
        <Text style={s.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text
          style={[
            s.stock,
            { color: Number(product.stock) > 0 ? "#16a34a" : "#dc2626" },
          ]}
        >
          {" "}
          {Number(product.stock) > 0 ? "In stock" : "Out of stock"}
        </Text>
        <View style={s.bottom}>
          <Text style={s.price} numberOfLines={1} adjustsFontSizeToFit>
            {formatPrice(product.price)}
          </Text>
          <Pressable
            style={[s.add, out && { opacity: 0.35 }]}
            disabled={out}
            onPress={onAdd}
            hitSlop={8}
          >
            <Ionicons name="add" size={20} color="#fff" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: "hidden",
    ...shadow,
  },
  imgWrap: {
    backgroundColor: "#fff",
    height: 140,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.soft,
  },
  img: { width: "100%", height: "100%", borderRadius: 8 },
  catPill: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: colors.soft,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    maxWidth: "70%",
  },
  catText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.blueDark,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  heart: { position: "absolute", top: 8, right: 8 },
  stockPill: {
    position: "absolute",
    bottom: 8,
    left: 8,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  stockText: { fontSize: 10, fontWeight: "700" },
  body: { padding: 12 },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.navy,
    lineHeight: 18,
    minHeight: 36,
  },
  spec: { fontSize: 11, color: colors.muted, marginTop: 2 },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    gap: 6,
  },
  price: { flex: 1, fontSize: 14, fontWeight: "800", color: colors.blue },
  add: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
  },
});
