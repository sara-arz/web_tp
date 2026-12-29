import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getProducts } from "../services/api";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductImage from "../components/ProductImage";
import HeartButton from "../components/HeartButton";
import Loading from "../components/Loading";
import ErrorView from "../components/ErrorView";
import { colors, formatPrice, shadow } from "../theme";

export default function WishlistScreen({ navigation }) {
  const { ids } = useWishlist();
  const { add } = useCart();
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setProducts(await getProducts());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <Loading text="Loading wishlist..." />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  const items = products.filter((p) => ids.includes(p.id));

  if (!items.length) {
    return (
      <View style={s.empty}>
        <View style={s.emptyIcon}>
          <Ionicons name="heart-outline" size={44} color="#ef4444" />
        </View>
        <Text style={s.emptyTitle}>Your wishlist is empty</Text>
        <Text style={s.emptySub}>
          Tap the heart on a laptop to save it here.
        </Text>
        <Pressable
          style={s.browse}
          onPress={() => navigation.navigate("Products")}
        >
          <Text style={s.browseText}>Browse laptops</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      data={items}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      ListHeaderComponent={
        !user ? (
          <View style={s.notice}>
            <Ionicons name="information-circle" size={18} color={colors.warn} />
            <Text style={s.noticeText}>
              Log in to keep your wishlist saved across devices.
            </Text>
          </View>
        ) : null
      }
      renderItem={({ item }) => {
        const out = item.stock === 0;
        return (
          <Pressable
            style={s.card}
            onPress={() =>
              navigation.navigate("ProductDetails", {
                id: item.id,
                product: item,
              })
            }
          >
            <ProductImage uri={item.image} style={s.img} iconSize={28} />
            <View style={s.info}>
              <View style={s.nameRow}>
                <Text style={s.name} numberOfLines={2}>
                  {item.name}
                </Text>
                <HeartButton productId={item.id} size={32} />
              </View>
              <Text style={s.price}>{formatPrice(item.price)}</Text>
              <Pressable
                style={[s.add, out && { opacity: 0.4 }]}
                disabled={out}
                onPress={() => add(item)}
              >
                <Ionicons name="bag-add-outline" size={16} color="#fff" />
                <Text style={s.addText}>
                  {out ? "Out of stock" : "Add to cart"}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        );
      }}
    />
  );
}

const s = StyleSheet.create({
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bg,
    padding: 24,
  },
  emptyIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#fee2e2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: colors.navy },
  emptySub: {
    color: colors.muted,
    marginTop: 6,
    marginBottom: 22,
    textAlign: "center",
  },
  browse: {
    backgroundColor: colors.blue,
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 14,
  },
  browseText: { color: "#fff", fontWeight: "700" },
  notice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.warnBg,
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
  },
  noticeText: { color: colors.warn, flex: 1, fontSize: 13, fontWeight: "500" },
  card: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 12,
    ...shadow,
  },
  img: { width: 96, height: 96, borderRadius: 14, backgroundColor: "#fff" },
  info: { flex: 1, marginLeft: 12 },
  nameRow: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  name: {
    flex: 1,
    fontWeight: "700",
    color: colors.navy,
    fontSize: 14,
    lineHeight: 18,
  },
  price: { color: colors.blue, fontWeight: "800", fontSize: 15, marginTop: 4 },
  add: {
    marginTop: 10,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.blue,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  addText: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
