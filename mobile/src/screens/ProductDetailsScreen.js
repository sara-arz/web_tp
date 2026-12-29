import React, { useEffect, useLayoutEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getProduct } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorView from "../components/ErrorView";
import ProductImage from "../components/ProductImage";
import QtyStepper from "../components/QtyStepper";
import CartButton from "../components/CartButton";
import HeartButton from "../components/HeartButton";
import WishlistButton from "../components/WishlistButton";
import { colors, formatPrice, shadow } from "../theme";

const SPEC_META = {
  processor: { label: "Processor", icon: "hardware-chip-outline" },
  ram: { label: "Memory", icon: "layers-outline" },
  storage: { label: "Storage", icon: "save-outline" },
  screen: { label: "Display", icon: "desktop-outline" },
  graphics: { label: "Graphics", icon: "game-controller-outline" },
};

export default function ProductDetailsScreen({ route, navigation }) {
  const { id, product: initial } = route.params;
  const { add } = useCart();
  const insets = useSafeAreaInsets();
  const [product, setProduct] = useState(initial || null);
  const [loading, setLoading] = useState(!initial);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{ flexDirection: "row", gap: 10 }}>
          <WishlistButton />
          <CartButton />
        </View>
      ),
    });
  }, [navigation]);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setProduct(await getProduct(id));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Always refresh from the API (fresh price/stock) even when we already have list data
  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch(() => {});
    if (!initial) load();
  }, [id]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  if (loading) return <Loading />;
  if (error || !product)
    return <ErrorView message={error || "Product not found"} onRetry={load} />;

  const specs = Object.entries(product.specs || {}).filter(([, v]) => v);
  const inStock = product.stock > 0;
  const maxQty = Math.max(1, product.stock);

  const onAdd = () => {
    add(product, qty);
    setAdded(true);
  };

  return (
    <View style={s.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 130 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.imageCard}>
          <ProductImage uri={product.image} style={s.img} iconSize={64} />
          <View style={s.catPill}>
            <Text style={s.catText}>{product.category}</Text>
          </View>
        </View>

        <View style={s.body}>
          <View style={s.nameRow}>
            <Text style={s.name}>{product.name}</Text>
            <HeartButton productId={product.id} size={42} />
          </View>

          <View style={s.priceRow}>
            <Text style={s.price}>{formatPrice(product.price)}</Text>
            <View
              style={[
                s.stock,
                {
                  backgroundColor: inStock ? colors.successBg : colors.dangerBg,
                },
              ]}
            >
              <Ionicons
                name={inStock ? "checkmark-circle" : "close-circle"}
                size={14}
                color={inStock ? colors.success : colors.danger}
              />
              <Text
                style={[
                  s.stockText,
                  { color: inStock ? colors.success : colors.danger },
                ]}
              >
                {inStock ? `In stock · ${product.stock}` : "Out of stock"}
              </Text>
            </View>
          </View>

          <Text style={s.h}>About this laptop</Text>
          <Text style={s.desc}>{product.description}</Text>

          {specs.length > 0 && (
            <>
              <Text style={[s.h, { marginTop: 24 }]}>Specifications</Text>
              <View style={s.specGrid}>
                {specs.map(([k, v]) => {
                  const meta = SPEC_META[k] || {
                    label: k,
                    icon: "information-circle-outline",
                  };
                  return (
                    <View key={k} style={s.spec}>
                      <View style={s.specIcon}>
                        <Ionicons
                          name={meta.icon}
                          size={18}
                          color={colors.blue}
                        />
                      </View>
                      <Text style={s.specLabel}>{meta.label}</Text>
                      <Text style={s.specValue} numberOfLines={2}>
                        {v}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Sticky buy bar */}
      <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <QtyStepper
          value={qty}
          onDec={() => setQty((q) => Math.max(1, q - 1))}
          onInc={() => setQty((q) => Math.min(maxQty, q + 1))}
        />
        <Pressable
          style={[
            s.buy,
            added && { backgroundColor: colors.success },
            !inStock && { opacity: 0.4 },
          ]}
          disabled={!inStock}
          onPress={onAdd}
        >
          <Ionicons
            name={added ? "checkmark" : "bag-add-outline"}
            size={20}
            color="#fff"
          />
          <Text style={s.buyText}>
            {added ? "Added to cart" : "Add to cart"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function Perk({ icon, text }) {
  return (
    <View style={s.perk}>
      <Ionicons name={icon} size={18} color={colors.blue} />
      <Text style={s.perkText}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  imageCard: {
    margin: 16,
    marginTop: 4,
    height: 280,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 20,
    ...shadow,
  },
  img: { width: "100%", height: "100%", borderRadius: 12 },
  catPill: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: colors.soft,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  catText: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.blueDark,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  body: { paddingHorizontal: 20 },
  nameRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  name: {
    flex: 1,
    fontSize: 24,
    fontWeight: "800",
    color: colors.navy,
    letterSpacing: -0.4,
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  price: { fontSize: 24, fontWeight: "800", color: colors.blue },
  stock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  stockText: { fontSize: 12, fontWeight: "700" },

  h: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.navy,
    marginBottom: 8,
    marginTop: 24,
  },
  desc: { color: "#4b5a70", lineHeight: 22, fontSize: 14.5 },
  specGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 4 },
  spec: {
    width: "48.5%",
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    ...shadow,
  },
  specIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.soft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  specLabel: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  specValue: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.navy,
    marginTop: 2,
  },
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...shadow,
    shadowOffset: { width: 0, height: -6 },
  },
  buy: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.blue,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buyText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
